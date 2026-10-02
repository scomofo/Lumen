import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { TopBar } from "@/components/top-bar";
import { OrganelleStation } from "@/components/stations/organelle-station";
import { Button } from "@/components/ui";
import { lessons } from "@/lib/course";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const passed = useProgress((state) => state.passed);
  const reset = useProgress((state) => state.reset);
  const [confirming, setConfirming] = useState(false);
  const firstOpen = lessons.find((lesson) => !passed[lesson.id]) ?? lessons[0];

  return (
    <div className="min-h-screen">
      <TopBar />
      <main className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-4 pb-16 sm:px-8 lg:grid-cols-[minmax(0,1.6fr)_20rem] lg:items-start">
        <section className="min-w-0">
          <p className="text-sm text-muted">A visual atlas of cell biology</p>
          <h1 className="mt-2 font-display text-2xl text-ink">The living cell</h1>
          <p className="mt-3 max-w-2xl text-muted">
            Seven stations, from the size of a cell to the way it divides. Read a little, then work
            the model. Knowledge checks stay marked in this browser.
          </p>
          <div className="mt-6">
            <OrganelleStation guided={false} />
          </div>
        </section>
        <aside className="min-w-0">
          <div className="flex items-end justify-between gap-3">
            <h2 className="font-display text-xl">Stations</h2>
            <Link
              to="/lesson/$id"
              params={{ id: firstOpen.id }}
              className="inline-flex min-h-11 items-center text-sm text-accent"
            >
              {passed[firstOpen.id] ? "Review" : "Continue"}
            </Link>
          </div>
          <ol className="mt-2">
            {lessons.map((lesson) => {
              const done = Boolean(passed[lesson.id]);
              return (
                <li key={lesson.id} className="border-b border-line">
                  <Link
                    to="/lesson/$id"
                    params={{ id: lesson.id }}
                    className="station-link flex min-h-16 items-center gap-4 px-3 py-4"
                  >
                    <span className="w-8 shrink-0 text-sm text-faint tabular-nums">{lesson.n}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium text-ink">{lesson.title}</span>
                      <span className="block text-sm text-muted">{lesson.kicker}</span>
                    </span>
                    <span className={done ? "text-sm text-accent" : "text-sm text-faint"}>
                      {done ? "Check passed" : "Open"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <div className="mt-6">
            {confirming ? (
              <div className="flex flex-wrap gap-2">
                <Button
                  tone="quiet"
                  onClick={() => {
                    reset();
                    setConfirming(false);
                  }}
                >
                  Confirm clear
                </Button>
                <Button tone="quiet" onClick={() => setConfirming(false)}>
                  Keep
                </Button>
              </div>
            ) : (
              <button
                type="button"
                className="min-h-11 text-sm text-faint"
                onClick={() => setConfirming(true)}
              >
                Clear progress
              </button>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
}
