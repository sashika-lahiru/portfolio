import Words from "./Words";
import s from "./NextSlide.module.css";

// What the work comes down to: three kinds of product. Static page, no scroll tricks.
const AREAS = [
  ["01", "Web apps", "React · Next.js · Tailwind"],
  ["02", "Mobile apps", "Flutter · Dart"],
  ["03", "Backends & data", "Golang · Laravel · Node.js · MySQL"],
];

/** The slide after the laptop: the laptop zooms into this page (`preview`, a copy for its screen) and the real one is already under it. */
export default function NextSlide({ preview = false }: { preview?: boolean }) {
  return (
    <section id={preview ? undefined : "build"} className={preview ? `${s.section} ${s.preview}` : s.section} {...(preview ? { "aria-hidden": true, inert: true } : {})}>
      <div className={s.page}>
        <p className="kicker">WHAT I BUILD</p>
        <h2>
          <Words text="Ideas in," /><br /><Words text="products" from={2} /> <span className="outline"><Words text="out." from={3} /></span>
        </h2>
        <ul className={s.areas}>
          {AREAS.map(([n, name, tech]) => (
            <li key={n}><small>{n}</small><b>{name}</b><span>{tech}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
