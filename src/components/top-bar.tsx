import { Link } from "@tanstack/react-router";
import { lessons } from "@/lib/course";
import { usePassedCount } from "@/lib/progress";

export function TopBar() {
  const passed = usePassedCount();

  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-8">
      <Link to="/" className="min-h-11 rounded-sm pr-2">
        <span className="block font-display text-xl text-ink">Lumen</span>
        <span className="block text-sm text-muted">Cell biology</span>
      </Link>
      <p className="text-sm text-muted tabular-nums">
        <span className="text-ink">{passed}</span>
        <span> / {lessons.length} checks</span>
      </p>
    </header>
  );
}
