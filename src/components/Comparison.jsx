import { notePath } from "../sitePages.js";
import { useLayoutEffect, useRef } from "react";
import { ArrowLeftRight, ArrowUpRight } from "lucide-react";
import { operations, pairs, pairHref, resolveComparison } from "../comparisons.js";
import { ShareLink } from "./PageTools";

const rows = [
  ["role", "Purpose"], ["input", "Inputs"], ["output", "Output"],
  ["use", "Use in a protocol"], ["scope", "Scope"], ["source", "Specification"],
];

function Selector({ side, item, other }) {
  return (
    <div className="operation">
      <select aria-label={side + " operation"} value={item.id} onChange={event => {
        const selected = event.target.value;
        location.hash = side === "First" ? pairHref(selected, other.id) : pairHref(other.id, selected);
      }}>
        {operations.map(option =>
          <option value={option.id} key={option.id} disabled={option === other}>{option.title}</option>)}
      </select>
      <a href={notePath(item.href)} aria-label={"Read about " + item.title}>Topic page <ArrowUpRight size={14}/></a>
    </div>
  );
}

export default function Comparison({ hash }) {
  const heading = useRef(null);
  const pair = resolveComparison(hash);
  const { left, right, distinction } = pair ?? {};
  useLayoutEffect(() => {
    heading.current.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, []);
  useLayoutEffect(() => {
    const old = document.title;
    document.title = (left ? left.title + " and " + right.title : "Comparison unavailable") + " · Cryptography in a Nutshell";
    return () => { document.title = old; };
  }, [left, right]);

  return (
    <main className="page-inner comparison">
      <nav aria-label="Comparison navigation"><a href="#overview">← Guide</a></nav>
      <div className="compare-title">
        <h1 tabIndex={-1} ref={heading}>{pair ? "Compare operations" : "Comparison unavailable"}</h1>
        {pair && <div className="page-actions"><ShareLink key={hash}/></div>}
      </div>
      <div className="compare-pairs" role="group" aria-label="Suggested comparisons">
        {pairs.map(([a, b]) => {
          const href = pairHref(a, b);
          const preset = resolveComparison(href);
          return <a key={href} href={href} aria-current={hash === href || hash === pairHref(b, a) ? "true" : undefined}>
            {preset.left.title} · {preset.right.title}
          </a>;
        })}
      </div>
      {pair && <>
        <div className="compare-controls">
          <Selector side="First" item={left} other={right}/>
          <button title="Swap columns" aria-label="Swap columns" onClick={() => {
            location.hash = pairHref(right.id, left.id);
          }}><ArrowLeftRight size={18}/></button>
          <Selector side="Second" item={right} other={left}/>
        </div>
        <p className="distinction" aria-live="polite">
          {distinction}
        </p>
        <dl className="compare-rows">
          {rows.map(([key, label]) => <div key={key}>
            <dt>{label}</dt>
            {[left, right].map(item => <dd key={item.id}>
              <span className="sr-only">{item.title}. </span>
              {key === "source" ?
                <a href={item.source} target="_blank" rel="noopener noreferrer">{item.reference} <ArrowUpRight size={15}/></a>
                : item[key]}
            </dd>)}
          </div>)}
        </dl>
      </>}
    </main>
  );
}
