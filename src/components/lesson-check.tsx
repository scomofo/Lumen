import { useState } from "react";
import { getLesson } from "@/lib/course";
import { useProgress } from "@/lib/progress";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";

export function LessonCheck({ lessonId }: { lessonId: string }) {
  const lesson = getLesson(lessonId);
  const markPassed = useProgress((state) => state.markPassed);
  const already = useProgress((state) => Boolean(state.passed[lessonId]));
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!lesson) return null;
  const questions = lesson.questions;
  const question = questions[index];

  function reveal() {
    if (choice === null || revealed || !question) return;
    setRevealed(true);
    if (choice === question.answer) setCorrect((count) => count + 1);
  }

  function next() {
    if (!question) return;
    const total = correct;
    if (index + 1 >= questions.length) {
      setFinished(true);
      if (total === questions.length) markPassed(lessonId);
      return;
    }
    setIndex((value) => value + 1);
    setChoice(null);
    setRevealed(false);
  }

  function retry() {
    setIndex(0);
    setChoice(null);
    setRevealed(false);
    setCorrect(0);
    setFinished(false);
  }

  return (
    <section className="mt-12 border-t border-line pt-8">
      <h2 className="font-display text-xl text-ink">Check</h2>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Three questions. All three correct passes this knowledge check; it does not assess
        independent performance of the activity.
        {already ? " You have already passed this check." : ""}
      </p>

      {finished ? (
        <div className="mt-6 max-w-2xl rounded-lg border border-line bg-surface p-4">
          <p className="font-display text-xl tabular-nums">
            {correct} / {questions.length}
          </p>
          <p className="mt-2 text-muted">
            {correct === questions.length
              ? "Knowledge check passed and saved in this browser. Try the station task again without the hints to practise applying it."
              : "Not a pass yet. The plate and the bench are still there if you want another look."}
          </p>
          <Button tone="quiet" className="mt-4" onClick={retry}>
            Try the check again
          </Button>
        </div>
      ) : (
        <div className="mt-6 max-w-2xl">
          <p className="text-sm text-faint tabular-nums">
            {index + 1} / {questions.length}
          </p>
          <h3 className="mt-2 font-display text-lg text-ink">{question.prompt}</h3>
          <div className="mt-4 grid gap-2" role="radiogroup" aria-label={question.prompt}>
            {question.choices.map((label, option) => {
              const isChoice = choice === option;
              const isAnswer = question.answer === option;
              return (
                <button
                  key={label}
                  type="button"
                  role="radio"
                  aria-checked={isChoice}
                  disabled={revealed}
                  onClick={() => setChoice(option)}
                  className={cn(
                    "press min-h-11 rounded-md border px-4 py-3 text-left text-sm",
                    !revealed && isChoice && "border-ink bg-surface",
                    !revealed && !isChoice && "border-line bg-surface",
                    revealed && isAnswer && "border-accent bg-surface",
                    revealed && isChoice && !isAnswer && "border-miss bg-surface",
                    revealed && !isAnswer && !isChoice && "border-line bg-surface text-muted",
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
          {revealed ? <p className="mt-4 text-sm text-muted">{question.why}</p> : null}
          <div className="mt-4 flex gap-2">
            {!revealed ? (
              <Button tone="inverse" disabled={choice === null} onClick={reveal}>
                Answer
              </Button>
            ) : (
              <Button tone="inverse" onClick={next}>
                {index + 1 === questions.length ? "See result" : "Next question"}
              </Button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
