import * as React from "react";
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
}

export const QuickReviewQuiz = React.memo(function QuickReviewQuiz({
  title = "Quick Review Questions",
  questions,
}: QuickReviewQuizProps) {
  const [answers, setAnswers] = React.useState<Record<string, string>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctId
  ).length;
  const progressValue =
    questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;

  const handleReset = React.useCallback(() => {
    setAnswers({});
  }, []);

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
            {answeredCount > 0 ? (
              <Button variant="outline" size="sm" onClick={handleReset}>
                <HugeiconsIcon icon={RotateLeft01Icon} data-icon="inline-start" />
                Reset
              </Button>
            ) : null}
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
                  <Badge variant={isCorrect ? "default" : "destructive"}>
                    {isCorrect ? "Correct" : "Incorrect"}
                  </Badge>
                ) : null}
              </div>

              <RadioGroup
                value={selected ?? ""}
                onValueChange={(val) =>
                  setAnswers((prev) => ({ ...prev, [q.id]: val }))
                }
                className="flex flex-col gap-2"
              >
                {q.options.map((opt) => {
                  const optionId = `${q.id}-${opt.id}`;
                  return (
                    <div
                      key={opt.id}
                      className="flex items-center gap-2 rounded-md border px-3 py-2 hover:bg-muted/50"
                    >
                      <RadioGroupItem value={opt.id} id={optionId} />
                      <Label
                        htmlFor={optionId}
                        className="flex-1 cursor-pointer font-normal"
                      >
                        {opt.label}
                      </Label>
                    </div>
                  );
                })}
              </RadioGroup>

              {isAnswered ? (
                <Alert variant={isCorrect ? "default" : "destructive"}>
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
              ) : null}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
});
