import { createFileRoute, Link } from "@tanstack/react-router";
import { TopBar } from "@/components/top-bar";
import { LessonCheck } from "@/components/lesson-check";
import { Station } from "@/components/stations";
import { getLesson, lessons } from "@/lib/course";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/lesson/$id")({
  component: LessonPage,
});

function LessonPage() {
  const { id } = Route.useParams();
  const lesson = getLesson(id);
  const passed = useProgress((state) => Boolean(state.passed[id]));

  if (!lesson) {
    return (
      <div className="min-h-screen">
        <TopBar />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <h1 className="font-display text-xl">No station by that name</h1>
          <Link to="/" className="mt-4 inline-flex min-h-11 items-center text-sm text-accent">
            Back to the atlas
          </Link>
        </main>
      </div>
    );
  }

  const index = lessons.findIndex((item) => item.id === lesson.id);
  const previous = index > 0 ? lessons[index - 1] : undefined;
  const next = index < lessons.length - 1 ? lessons[index + 1] : undefined;

  return (
    <div className="min-h-screen">
      <TopBar />
      <main className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-8">
        <Link to="/" className="inline-flex min-h-11 items-center text-sm text-muted">
          Atlas
        </Link>
        <div className="lesson-header grid gap-4 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div>
            <p className="mt-4 text-sm text-muted">
              Station {lesson.n}
              {passed ? <span className="text-accent"> · Check passed</span> : null}
            </p>
            <h1 className="mt-2 font-display text-2xl text-ink">{lesson.title}</h1>
            <p className="mt-4 max-w-2xl text-lg text-ink">{lesson.lede}</p>
          </div>
          <p className="mt-3 max-w-2xl text-muted lg:mt-4">{lesson.body}</p>
        </div>
        <div className="lesson-station">
          <Station id={lesson.id} />
        </div>
        <LessonCheck key={lesson.id} lessonId={lesson.id} />
        <nav className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
          {previous ? (
            <Link
              to="/lesson/$id"
              params={{ id: previous.id }}
              className="inline-flex min-h-11 items-center text-sm text-ink"
            >
              {previous.n} {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to="/lesson/$id"
              params={{ id: next.id }}
              className="inline-flex min-h-11 items-center text-sm text-accent"
            >
              {next.title}
            </Link>
          ) : (
            <Link to="/" className="inline-flex min-h-11 items-center text-sm text-accent">
              Back to the atlas
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
}
