"use client"

import * as React from "react"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Accordion as AccordionPrimitive } from "radix-ui"

interface AccordionOpenContextValue {
  isOpen: (value: string) => boolean
}

const AccordionOpenContext = React.createContext<AccordionOpenContextValue>({
  isOpen: () => false,
})

const AccordionItemContext = React.createContext<{ value: string }>({
  value: "",
})

function Accordion(
  props: React.ComponentProps<typeof AccordionPrimitive.Root>
) {
  const isMultiple = props.type === "multiple"
  const isControlled = props.value !== undefined

  const [uncontrolledSingle, setUncontrolledSingle] = React.useState<string>(
    !isMultiple && typeof props.defaultValue === "string"
      ? props.defaultValue
      : ""
  )
  const [uncontrolledMultiple, setUncontrolledMultiple] = React.useState<
    string[]
  >(
    isMultiple && Array.isArray(props.defaultValue) ? props.defaultValue : []
  )

  const isOpen = React.useCallback(
    (itemValue: string) => {
      if (isMultiple) {
        const list =
          isControlled && Array.isArray(props.value)
            ? props.value
            : uncontrolledMultiple
        return list.includes(itemValue)
      }
      const val =
        isControlled && typeof props.value === "string"
          ? props.value
          : uncontrolledSingle
      return val === itemValue
    },
    [
      isMultiple,
      isControlled,
      props.value,
      uncontrolledMultiple,
      uncontrolledSingle,
    ]
  )

  if (props.type === "multiple") {
    const { onValueChange, ...rest } = props
    return (
      <AccordionOpenContext.Provider value={{ isOpen }}>
        <AccordionPrimitive.Root
          data-slot="accordion"
          {...rest}
          onValueChange={(nextValue) => {
            if (!isControlled) {
              setUncontrolledMultiple(nextValue)
            }
            onValueChange?.(nextValue)
          }}
        />
      </AccordionOpenContext.Provider>
    )
  }

  const { onValueChange, ...rest } = props
  return (
    <AccordionOpenContext.Provider value={{ isOpen }}>
      <AccordionPrimitive.Root
        data-slot="accordion"
        {...rest}
        onValueChange={(nextValue) => {
          if (!isControlled) {
            setUncontrolledSingle(nextValue)
          }
          onValueChange?.(nextValue)
        }}
      />
    </AccordionOpenContext.Provider>
  )
}

function AccordionItem({
  className,
  value,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionItemContext.Provider value={{ value }}>
      <AccordionPrimitive.Item
        data-slot="accordion-item"
        value={value}
        className={cn("border-b last:border-b-0", className)}
        {...props}
      />
    </AccordionItemContext.Provider>
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-[color,background-color,box-shadow,transform,opacity] duration-150 ease-out outline-none hover:underline active:scale-[0.99] active:opacity-85 motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon className="pointer-events-none size-4 shrink-0 translate-y-0.5 text-muted-foreground transition-transform duration-200 ease-out motion-reduce:transition-none" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  const { isOpen } = React.useContext(AccordionOpenContext)
  const { value } = React.useContext(AccordionItemContext)
  const shouldReduceMotion = useReducedMotion()
  const open = isOpen(value)

  return (
    <AnimatePresence initial={false}>
      {open ? (
        <AccordionPrimitive.Content forceMount asChild {...props}>
          <motion.div
            data-slot="accordion-content"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { height: 0, opacity: 0 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { height: "auto", opacity: 1 }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { height: 0, opacity: 0 }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0.15, ease: "easeOut" }
                : {
                    height: { type: "spring", bounce: 0, duration: 0.32 },
                    opacity: { duration: 0.2, ease: "easeOut" },
                  }
            }
            className="overflow-hidden text-sm"
          >
            <div className={cn("pt-0 pb-4", className)}>{children}</div>
          </motion.div>
        </AccordionPrimitive.Content>
      ) : null}
    </AnimatePresence>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
