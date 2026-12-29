"use client";

import { useEffect, useRef, useState } from "react";
import { Words } from "@/components/words";
import { questions } from "@/lib/site";

const FIRST_POP_MS = 700;
const NEXT_POP_MS = 950;

// Questions as a blister pack. Capsules drop out one by one as they scroll into view,
// and pressing one puts it back or pops it again.
export function PillPack() {
  const [open, setOpen] = useState<number[]>([]);
  const root = useRef<HTMLUListElement>(null);
  const handled = useRef(new Set<number>()); // Already popped, or pressed by the visitor.

  useEffect(() => {
    const cells = [...(root.current?.children ?? [])];
    const inView = new Set<number>();
    let timer: ReturnType<typeof setTimeout> | undefined;

    function popNext() {
      timer = undefined;
      const next = cells.findIndex((_, index) => inView.has(index) && !handled.current.has(index));
      if (next < 0) return;
      handled.current.add(next);
      setOpen((now) => [...now, next]);
      timer = setTimeout(popNext, NEXT_POP_MS);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = cells.indexOf(entry.target);
          if (entry.isIntersecting) inView.add(index);
          else inView.delete(index);
        }
        if (inView.size) timer ??= setTimeout(popNext, FIRST_POP_MS);
      },
      { threshold: 0.8 },
    );
    for (const cell of cells) observer.observe(cell);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  function toggle(index: number) {
    handled.current.add(index);
    setOpen((now) => (now.includes(index) ? now.filter((other) => other !== index) : [...now, index]));
  }

  return (
    <ul ref={root} className="pack">
      {questions.map((item, index) => {
        const isOpen = open.includes(index);
        return (
          <li key={item.question} data-reveal className="pill-cell" data-open={isOpen}>
            <div id={`answer-${index}`} className="pill-answer">
              <p className="glide font-bold [--d:180ms]">{item.question}</p>
              <p className="glide [--d:280ms]">{item.answer}</p>
            </div>
            <button
              type="button"
              className="pill-button"
              aria-expanded={isOpen}
              aria-controls={`answer-${index}`}
              aria-label={item.question}
              onClick={() => toggle(index)}
            >
              <span>
                {/* One child, so the capsule keeps the words on shared lines. */}
                <span>
                  <Words>{item.question}</Words>
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
