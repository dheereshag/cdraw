import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CancelCircleIcon,
  CheckmarkCircle02Icon,
  RotateLeft01Icon,
} from "@hugeicons/core-free-icons";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

export interface QuizQuestion {
  id: string;
  question: React.ReactNode;
  options: {
    id: string;
    label: React.ReactNode;
  }[];
  correctId: string;
  explanation?: React.ReactNode;
}

interface QuickReviewQuizProps {
  title?: string;
  questions: QuizQuestion[];
  storageKey?: string;
}

function readStoredAnswers(storageKey?: string): Record<string, string> {
  if (!storageKey || typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const clean: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === "string") {
        clean[k] = v;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function writeStoredAnswers(
  storageKey: string | undefined,
  nextAnswers: Record<string, string>
) {
  if (!storageKey || typeof window === "undefined") return;
  try {
    if (Object.keys(nextAnswers).length === 0) {
      window.localStorage.removeItem(storageKey);
    } else {
      window.localStorage.setItem(storageKey, JSON.stringify(nextAnswers));
    }
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export const QuickReviewQuiz = React.memo(function QuickReviewQuiz({
  title = "Quick Review Questions",
  questions,
  storageKey,
}: QuickReviewQuizProps) {
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [undoSnapshot, setUndoSnapshot] = React.useState<Record<
    string,
    string
  > | null>(null);

  // Load persisted answers after mount to prevent SSR hydration mismatch
  React.useEffect(() => {
    setAnswers(readStoredAnswers(storageKey));
    setUndoSnapshot(null);
  }, [storageKey]);

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctId
  ).length;
  const progressValue =
    questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;

  const handleSelect = React.useCallback(
    (questionId: string, optionId: string) => {
      setUndoSnapshot(null);
      setAnswers((prev) => {
        const next = { ...prev, [questionId]: optionId };
        writeStoredAnswers(storageKey, next);
        return next;
      });
    },
    [storageKey]
  );

  const handleReset = React.useCallback(() => {
    setAnswers((prev) => {
      if (Object.keys(prev).length > 0) {
        setUndoSnapshot(prev);
      }
      writeStoredAnswers(storageKey, {});
      return {};
    });
  }, [storageKey]);

  const handleUndoReset = React.useCallback(() => {
    if (!undoSnapshot) return;
    setAnswers(undoSnapshot);
    writeStoredAnswers(storageKey, undoSnapshot);
    setUndoSnapshot(null);
  }, [storageKey, undoSnapshot]);

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3">
        <div className="flex w-full flex-wrap items-start justify-between gap-2">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <CardTitle>{title}</CardTitle>
            <CardDescription>
              Select an answer for each question to check your understanding.
            </CardDescription>
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <AnimatePresence initial={false} mode="wait">
              {answeredCount > 0 ? (
                <motion.div
                  key="reset-btn"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", bounce: 0, duration: 0.25 }}
                >
                  <Button variant="outline" size="sm" onClick={handleReset}>
                    <HugeiconsIcon
                      icon={RotateLeft01Icon}
                      data-icon="inline-start"
                    />
                    Reset
                  </Button>
                </motion.div>
              ) : undoSnapshot ? (
                <motion.div
                  key="undo-btn"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", bounce: 0, duration: 0.25 }}
                >
                  <Button variant="outline" size="sm" onClick={handleUndoReset}>
                    <HugeiconsIcon
                      icon={RotateLeft01Icon}
                      data-icon="inline-start"
                    />
                    Undo
                  </Button>
                </motion.div>
              ) : null}
            </AnimatePresence>
            <Badge variant="secondary">
              Score: {correctCount} / {questions.length}
            </Badge>
          </div>
        </div>
        <Progress value={progressValue} />
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        {questions.map((q, index) => {
          const selected = answers[q.id];
          const isAnswered = selected !== undefined;
          const isCorrect = selected === q.correctId;

          return (
            <div
              key={q.id}
              className="flex flex-col gap-3 rounded-lg border p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium leading-relaxed">
                  <span className="mr-2 text-muted-foreground">
                    {index + 1}.
                  </span>
                  {q.question}
                </p>
                {isAnswered ? (
                  <Badge variant={isCorrect ? "success" : "destructive"}>
                    {isCorrect ? "Correct" : "Incorrect"}
                  </Badge>
                ) : null}
              </div>

              <RadioGroup
                value={selected ?? ""}
                onValueChange={(val) => handleSelect(q.id, val)}
                className="flex flex-col gap-2"
              >
                {q.options.map((opt) => {
                  const optionId = `${q.id}-${opt.id}`;
                  const isSelected = selected === opt.id;
                  const isOptionCorrect = opt.id === q.correctId;
                  const highlightCorrect = isAnswered && isOptionCorrect;
                  const highlightWrong =
                    isAnswered && isSelected && !isOptionCorrect;

                  return (
                    <Label
                      key={opt.id}
                      htmlFor={optionId}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2.5 font-normal transition-[background-color,border-color,transform] duration-150 active:scale-[0.99] motion-reduce:active:scale-100",
                        highlightCorrect
                          ? "border-[var(--success)]/60 bg-[var(--success)]/10 text-foreground"
                          : highlightWrong
                            ? "border-destructive/60 bg-destructive/10 text-foreground"
                            : "hover:bg-muted/50"
                      )}
                    >
                      <RadioGroupItem value={opt.id} id={optionId} />
                      <span className="flex-1 leading-relaxed">
                        {opt.label}
                      </span>
                      {!isCorrect && highlightCorrect ? (
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--success)]">
                          <HugeiconsIcon
                            icon={CheckmarkCircle02Icon}
                            className="size-3.5"
                          />
                          Correct answer
                        </span>
                      ) : null}
                    </Label>
                  );
                })}
              </RadioGroup>

              <AnimatePresence initial={false}>
                {isAnswered ? (
                  <motion.div
                    key="explanation"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <Alert variant={isCorrect ? "success" : "destructive"}>
                      {isCorrect ? (
                        <HugeiconsIcon icon={CheckmarkCircle02Icon} />
                      ) : (
                        <HugeiconsIcon icon={CancelCircleIcon} />
                      )}
                      <AlertTitle>
                        {isCorrect ? "Correct!" : "Not quite right"}
                      </AlertTitle>
                      {q.explanation ? (
                        <AlertDescription>{q.explanation}</AlertDescription>
                      ) : null}
                    </Alert>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
});
