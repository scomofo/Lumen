import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "solid" | "quiet" | "inverse" | "well";
};

const tones: Record<NonNullable<ButtonProps["tone"]>, string> = {
  solid: "bg-accent text-accent-fg",
  quiet: "border border-line bg-surface text-ink",
  inverse: "bg-ink text-bg",
  well: "border border-plate bg-transparent text-well-fg",
};

export function Button({ tone = "solid", className, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "press inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-4 text-sm font-medium disabled:opacity-40",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  pressed?: boolean;
  onDark?: boolean;
  children: ReactNode;
};

export function Chip({ pressed, onDark, className, type = "button", ...props }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={pressed}
      className={cn(
        "press inline-flex min-h-11 shrink-0 items-center rounded-full px-3 text-sm",
        onDark
          ? pressed
            ? "bg-accent-fg text-well"
            : "border border-plate text-well-fg"
          : pressed
            ? "bg-ink text-bg"
            : "border border-line bg-surface text-ink",
        className,
      )}
      {...props}
    />
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted">{children}</p>;
}
