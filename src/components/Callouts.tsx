import s from "./Callouts.module.css";

/** Two notes beside the figure, each with a hand drawn arrow that points at it. Edit the words here. */
export default function Callouts() {
  return (
    <>
      <p data-drift className={`${s.callout} ${s.right}`}>
        <span className={s.note}>
          <b>Hey, I&apos;m Saranga</b>
          <small>Software Engineer from Colombo</small>
        </span>
        <svg viewBox="0 0 160 80" aria-hidden="true">
          <path d="M155 8 C 108 -6, 46 14, 10 62" pathLength={1} />
          <path d="M8 40 L 9 64 L 32 59" pathLength={1} />
        </svg>
      </p>
      <p data-drift className={`${s.callout} ${s.left}`}>
        <span className={s.note}>
          <b>I build web &amp; mobile apps</b>
          <small>React · Golang · Flutter</small>
        </span>
        <svg viewBox="0 0 100 120" aria-hidden="true">
          <path d="M10 4 C 6 58, 38 96, 90 110" pathLength={1} />
          <path d="M72 93 L 92 111 L 68 119" pathLength={1} />
        </svg>
      </p>
    </>
  );
}
