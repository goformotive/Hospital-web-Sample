import { Fragment } from "react";

// Splits a line into words that rise into place one after another (see "Text reveal" in globals.css).
export function Words({ children, start = 0 }: { children: string; start?: number }) {
  return children.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span className="word">
        <span style={{ "--i": start + index } as React.CSSProperties}>{word}</span>
      </span>
    </Fragment>
  ));
}
