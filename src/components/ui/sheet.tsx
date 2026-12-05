import * as React from "react"
import { cn } from "cn"
import { XIcon } from "lucide-react"
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react"
import { Dialog as SheetPrimitive } from "radix-ui"

const DECELERATION_RATE = 0.998
const RUBBERBAND_CONSTANT = 0.55
const DRAG_COMMIT_THRESHOLD = 8

function rubberband(
  overshoot: number,
  dimension: number,
  constant = RUBBERBAND_CONSTANT
): number {
  if (dimension <= 0) return 0
  return (
    (overshoot * dimension * constant) /
    (dimension + constant * Math.abs(overshoot))
  )
}

function project(
  initialVelocity: number,
  decelerationRate = DECELERATION_RATE
): number {
  return ((initialVelocity / 1000) * decelerationRate) / (1 - decelerationRate)
}

function getLiveAxisOffset(el: HTMLElement, isHorizontal: boolean): number {
  const transform = getComputedStyle(el).transform
  if (!transform || transform === "none") return 0
  const matrix = new DOMMatrixReadOnly(transform)
  return isHorizontal ? matrix.m41 : matrix.m42
}

function computeReleaseVelocity(
  samples: Array<{ pos: number; t: number }>,
  now: number
): number {
  const recent = samples.filter((s) => now - s.t <= 100)
  if (recent.length < 2) return 0
  const first = recent[0]
  const last = recent[recent.length - 1]
  if (now - last.t > 80) return 0
  const dt = (last.t - first.t) / 1000
  if (dt < 0.004) return 0
  return (last.pos - first.pos) / dt
}

interface SheetContextValue {
  open: boolean
  setOpen: (open: boolean) => void
}

const SheetContext = React.createContext<SheetContextValue>({
  open: false,
  setOpen: () => {},
})

function Sheet({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Root>) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = openProp !== undefined
  const open = isControlled ? openProp : uncontrolledOpen

  const handleOpenChange = React.useCallback(
    (nextOpen: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(nextOpen)
      }
      onOpenChange?.(nextOpen)
    },
    [isControlled, onOpenChange]
  )

  return (
    <SheetContext.Provider value={{ open, setOpen: handleOpenChange }}>
      <SheetPrimitive.Root
        data-slot="sheet"
        open={open}
        onOpenChange={handleOpenChange}
        {...props}
      />
    </SheetContext.Provider>
  )
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      forceMount
      asChild
      {...props}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0.16 : 0.24,
          ease: "easeOut",
        }}
        className={cn("fixed inset-0 z-50 bg-black/50", className)}
      />
    </SheetPrimitive.Overlay>
  )
}

interface ExitConfig {
  target: number | string
  velocity: number
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onClickCapture,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
}) {
  const { open, setOpen } = React.useContext(SheetContext)
  const shouldReduceMotion = useReducedMotion()
  const contentRef = React.useRef<HTMLDivElement>(null)

  const isHorizontal = side === "left" || side === "right"
  const dismissDirection = side === "left" || side === "top" ? -1 : 1
  const offscreenPercent = dismissDirection === -1 ? "-100%" : "100%"

  const axisValue = useMotionValue<number | string>(offscreenPercent)
  const exitConfigRef = React.useRef<ExitConfig>({
    target: offscreenPercent,
    velocity: 0,
  })

  const gestureRef = React.useRef<{
    active: boolean
    committed: boolean
    rejected: boolean
    pointerId: number
    startX: number
    startY: number
    committedPrimaryDelta: number
    originOffset: number
    dimension: number
    samples: Array<{ pos: number; t: number }>
    suppressNextClick: boolean
  }>({
    active: false,
    committed: false,
    rejected: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    committedPrimaryDelta: 0,
    originOffset: 0,
    dimension: 0,
    samples: [],
    suppressNextClick: false,
  })

  React.useEffect(() => {
    if (open) {
      exitConfigRef.current = { target: offscreenPercent, velocity: 0 }
    }
  }, [open, offscreenPercent])

  const handlePointerDown = React.useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerDown?.(e)
      if (shouldReduceMotion) return
      if (e.pointerType === "mouse" && e.button !== 0) return

      const target = e.target as HTMLElement | null
      if (
        target?.closest(
          "input, textarea, select, [contenteditable='true'], [data-no-sheet-drag]"
        )
      ) {
        return
      }

      const g = gestureRef.current
      g.active = true
      g.committed = false
      g.rejected = false
      g.pointerId = e.pointerId
      g.startX = e.clientX
      g.startY = e.clientY
      g.committedPrimaryDelta = 0
      g.originOffset = 0
      g.dimension = 0
      g.samples = []
      g.suppressNextClick = false
    },
    [onPointerDown, shouldReduceMotion]
  )

  const handlePointerMove = React.useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e)
      const g = gestureRef.current
      if (!g.active || g.rejected || e.pointerId !== g.pointerId) return

      const el = contentRef.current
      if (!el) return

      const dx = e.clientX - g.startX
      const dy = e.clientY - g.startY
      const primaryDelta = isHorizontal ? dx : dy
      const crossDelta = isHorizontal ? dy : dx

      if (!g.committed) {
        const absPrimary = Math.abs(primaryDelta)
        const absCross = Math.abs(crossDelta)
        if (absCross >= DRAG_COMMIT_THRESHOLD && absCross > absPrimary) {
          g.rejected = true
          g.active = false
          return
        }
        if (absPrimary < DRAG_COMMIT_THRESHOLD) {
          return
        }

        g.committed = true
        g.committedPrimaryDelta = primaryDelta
        const rect = el.getBoundingClientRect()
        g.dimension = isHorizontal ? rect.width : rect.height
        const liveOffset = getLiveAxisOffset(el, isHorizontal)
        axisValue.stop()
        axisValue.set(liveOffset)
        g.originOffset = liveOffset
        g.samples = [{ pos: liveOffset, t: performance.now() }]
        try {
          el.setPointerCapture(e.pointerId)
        } catch {
          // Ignore if pointer capture is unavailable
        }
      }

      const rawOffset =
        g.originOffset + (primaryDelta - g.committedPrimaryDelta)
      const isDismissSide = rawOffset * dismissDirection >= 0
      const nextOffset = isDismissSide
        ? rawOffset
        : rubberband(rawOffset, g.dimension, RUBBERBAND_CONSTANT)

      axisValue.set(nextOffset)
      const now = performance.now()
      g.samples.push({ pos: nextOffset, t: now })
      if (g.samples.length > 16) {
        g.samples = g.samples.filter((s) => now - s.t <= 120)
      }
    },
    [axisValue, dismissDirection, isHorizontal, onPointerMove]
  )

  const finishGesture = React.useCallback(
    (e: React.PointerEvent<HTMLDivElement>, cancelled: boolean) => {
      const g = gestureRef.current
      if (!g.active || e.pointerId !== g.pointerId) return

      const wasCommitted = g.committed
      const dim = g.dimension
      const samples = g.samples

      g.active = false
      g.committed = false
      g.rejected = false

      const el = contentRef.current
      if (el && wasCommitted) {
        try {
          if (el.hasPointerCapture(e.pointerId)) {
            el.releasePointerCapture(e.pointerId)
          }
        } catch {
          // Ignore if pointer capture is already released
        }
      }

      if (!wasCommitted) return

      g.suppressNextClick = true
      requestAnimationFrame(() => {
        g.suppressNextClick = false
      })

      const now = performance.now()
      const velocity = cancelled ? 0 : computeReleaseVelocity(samples, now)
      const currentRaw = axisValue.get()
      const current =
        typeof currentRaw === "number"
          ? currentRaw
          : el
            ? getLiveAxisOffset(el, isHorizontal)
            : 0

      const projectedEndpoint = current + project(velocity, DECELERATION_RATE)
      const shouldDismiss =
        !cancelled &&
        dim > 0 &&
        projectedEndpoint * dismissDirection >= dim * 0.5

      if (shouldDismiss) {
        exitConfigRef.current = {
          target: dismissDirection * dim,
          velocity,
        }
        setOpen(false)
      } else {
        animate(axisValue, 0, {
          type: "spring",
          bounce: 0,
          duration: 0.35,
          velocity,
        })
      }
    },
    [axisValue, dismissDirection, isHorizontal, setOpen]
  )

  const handlePointerUp = React.useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerUp?.(e)
      finishGesture(e, false)
    },
    [finishGesture, onPointerUp]
  )

  const handlePointerCancel = React.useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerCancel?.(e)
      finishGesture(e, true)
    },
    [finishGesture, onPointerCancel]
  )

  const handleClickCapture = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (gestureRef.current.suppressNextClick) {
        e.preventDefault()
        e.stopPropagation()
        gestureRef.current.suppressNextClick = false
        return
      }
      onClickCapture?.(e)
    },
    [onClickCapture]
  )

  const motionStyle = shouldReduceMotion
    ? undefined
    : isHorizontal
      ? { x: axisValue }
      : { y: axisValue }

  return (
    <AnimatePresence
      custom={exitConfigRef.current}
      onExitComplete={() => {
        if (!open) {
          axisValue.set(offscreenPercent)
        }
      }}
    >
      {open ? (
        <SheetPortal forceMount>
          <SheetOverlay />
          <SheetPrimitive.Content
            data-slot="sheet-content"
            forceMount
            asChild
            {...props}
          >
            <motion.div
              ref={contentRef}
              custom={exitConfigRef.current}
              initial="initial"
              animate="animate"
              exit="exit"
              variants={{
                initial: shouldReduceMotion
                  ? { opacity: 0 }
                  : isHorizontal
                    ? { x: offscreenPercent }
                    : { y: offscreenPercent },
                animate: shouldReduceMotion
                  ? {
                      opacity: 1,
                      transition: { duration: 0.2, ease: "easeOut" },
                    }
                  : {
                      ...(isHorizontal ? { x: 0 } : { y: 0 }),
                      transition: {
                        type: "spring",
                        bounce: 0,
                        duration: 0.35,
                      },
                    },
                exit: (custom: ExitConfig | undefined) => {
                  if (shouldReduceMotion) {
                    return {
                      opacity: 0,
                      transition: { duration: 0.16, ease: "easeOut" },
                    }
                  }
                  const target = custom?.target ?? offscreenPercent
                  const velocity = custom?.velocity ?? 0
                  return {
                    ...(isHorizontal ? { x: target } : { y: target }),
                    transition: {
                      type: "spring",
                      bounce: 0,
                      duration: 0.35,
                      velocity,
                    },
                  }
                },
              }}
              style={motionStyle}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerCancel}
              onClickCapture={handleClickCapture}
              className={cn(
                "fixed z-50 flex flex-col gap-4 bg-background/85 backdrop-blur-xl shadow-lg outline-none",
                side === "right" &&
                  "inset-y-0 right-0 h-full w-3/4 touch-pan-y border-l sm:max-w-sm",
                side === "left" &&
                  "inset-y-0 left-0 h-full w-3/4 touch-pan-y border-r sm:max-w-sm",
                side === "top" &&
                  "inset-x-0 top-0 h-auto touch-pan-x border-b",
                side === "bottom" &&
                  "inset-x-0 bottom-0 h-auto touch-pan-x border-t",
                className
              )}
            >
              {children}
              {showCloseButton && (
                <SheetPrimitive.Close className="absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-[opacity,transform] duration-150 ease-out hover:opacity-100 active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-secondary">
                  <XIcon className="size-4" />
                  <span className="sr-only">Close</span>
                </SheetPrimitive.Close>
              )}
            </motion.div>
          </SheetPrimitive.Content>
        </SheetPortal>
      ) : null}
    </AnimatePresence>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-1.5 p-4", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  )
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("font-semibold text-foreground", className)}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
