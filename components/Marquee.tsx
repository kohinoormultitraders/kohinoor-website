import { Children, cloneElement, isValidElement, type ReactNode } from "react";

// Endless horizontal scroller. The content is rendered twice and the track slides by
// exactly one copy, so the loop is seamless. Pure CSS (see .marquee in globals.css).
//
// The second copy is hidden from screen readers and its links are taken out of the tab
// order, but it is NOT `inert`: inert would also block the mouse, so logos from the
// second copy would lose their hover effect whenever they scroll into view.
export function Marquee({
  children,
  seconds,
  className = "",
}: {
  children: ReactNode;
  seconds: number;
  className?: string;
}) {
  const copy = Children.map(children, (child) =>
    isValidElement<{ tabIndex?: number }>(child) && child.type === "a"
      ? cloneElement(child, { tabIndex: -1 })
      : child
  );

  return (
    <div className={("marquee " + className).trim()} style={{ ["--dur" as string]: `${seconds}s` }}>
      <div className="marquee__track">
        <div className="marquee__group">{children}</div>
        <div className="marquee__group" aria-hidden="true">
          {copy}
        </div>
      </div>
    </div>
  );
}
