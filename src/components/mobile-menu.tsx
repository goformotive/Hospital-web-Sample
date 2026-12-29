"use client";

import { useRef, type ReactNode } from "react";

// Native <details> opens without JavaScript; the handler only closes it after a link is tapped.
export function MobileMenu({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  return (
    <details ref={ref} className="md:hidden">
      <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-md border border-line px-4 font-medium [&::-webkit-details-marker]:hidden">
        Menu
      </summary>
      <nav
        aria-label="Mobile"
        className="absolute inset-x-0 top-full border-b border-line bg-background px-2 py-2 shadow-lg"
        onClick={(event) => {
          if ((event.target as Element).closest("a")) {
            ref.current?.removeAttribute("open");
          }
        }}
      >
        {children}
      </nav>
    </details>
  );
}
