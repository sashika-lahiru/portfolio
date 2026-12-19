import { CSSProperties, Fragment } from "react";

/** Splits a heading into words that rise one after another. `from` continues the order of an earlier group. */
export default function Words({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="word" style={{ "--i": from + i } as CSSProperties}><span>{word}</span></span>
    </Fragment>
  ));
}
