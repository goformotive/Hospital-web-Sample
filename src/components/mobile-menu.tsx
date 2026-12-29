"use client";

import { useRef, type ReactNode } from "react";

// A native popover: the browser handles Escape and focus. Script only closes it after a link is tapped.
export function MobileMenu({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDivElement>(null);

  return (
    <div className="lg:hidden">
      <button type="button" popoverTarget="menu" aria-label="Open menu" className="-mr-2 grid size-12 place-items-center">
        <svg aria-hidden viewBox="0 0 24 24" className="size-7" stroke="currentColor" strokeWidth="2.75">
          <path d="M2 8h20M2 16h20" />
        </svg>
      </button>
      <div
        ref={menu}
        id="menu"
        popover="auto"
        className="menu"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) menu.current?.hidePopover();
        }}
      >
        <button
          type="button"
          popoverTarget="menu"
          popoverTargetAction="hide"
          aria-label="Close menu"
          className="mr-2 mt-3 grid size-12 shrink-0 place-items-center self-end"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="size-7" stroke="currentColor" strokeWidth="2.75">
            <path d="m4 4 16 16M20 4 4 20" />
          </svg>
        </button>
        {children}
      </div>
    </div>
  );
}
