import * as React from "react";
import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <header
      className={cn(
        "space-y-3",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <p className="type-caption font-semibold text-muted">{eyebrow}</p>
      ) : null}
      <h2
        className={cn(
          "type-h2 text-text",
          align === "center" ? "mx-auto" : "",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "type-body max-w-2xl text-muted",
            align === "center" ? "mx-auto" : "",
          )}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
