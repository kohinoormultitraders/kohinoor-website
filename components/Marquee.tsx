import type { ReactNode } from "react";

// Endless horizontal scroller. The content is rendered twice and the track slides by
// exactly one copy, so the loop is seamless. Pure CSS (see .marquee in globals.css).
export function Marquee({
  children,
  seconds,
  className = "",
}: {
  children: ReactNode;
  seconds: number;
  className?: string;
}) {
  return (
    <div className={("marquee " + className).trim()} style={{ ["--dur" as string]: `${seconds}s` }}>
      <div className="marquee__track">
        <div className="marquee__group">{children}</div>
        <div className="marquee__group" aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}