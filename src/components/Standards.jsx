import { useEffect } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { filterReferences } from "../references.js";

export default function Standards({ query, onQuery }) {
  const groups = filterReferences(query);
  const count = groups.reduce((total, group) => total + group.nodes.length, 0);
  useEffect(() => {
    function reveal() {
      if (!location.hash.startsWith("#ref-")) return;
      const item = document.getElementById(location.hash.slice(1));
      const group = item?.closest("details");
      if (group) {
        group.open = true;
        item.scrollIntoView({block: "center"});
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, [query]);

  return (
    <section id="standards" aria-labelledby="standards-title" className="mt-12 border-t border-slate-300 pt-8">
      <h2 id="standards-title" className="font-heading text-2xl font-bold">Standards &amp; References</h2>
      <p className="mt-2 max-w-3xl">
        Explore the documents behind the guide. The labels show publication status at the last review.
        A published document can cover several uses, each with different requirements.
        Check the publisher’s page for amendments and errata. Some ISO texts require purchase.
      </p>
      <div className="my-5 flex flex-wrap items-center gap-3">
        <label className="flex-1 min-w-0">
          <span className="sr-only">Filter references</span>
          <input type="search" value={query} onChange={event => onQuery(event.target.value)}
            placeholder="Filter by topic, document or status"
            className="w-full rounded-lg border border-slate-400 bg-white px-3 py-2 text-slate-900 dark:bg-slate-900 dark:text-white" />
        </label>
        <span role="status" className="text-sm">{count} {count === 1 ? "reference" : "references"}</span>
        {query && <button type="button" className="underline" onClick={() => onQuery("")}>Clear</button>}
      </div>
      {!count && <p>Try a document number such as 203 or a topic such as TLS.</p>}
      {groups.map(group => (
        <details key={group.id + query} className="ref-group" open={Boolean(query.trim())}>
          <summary><ChevronRight size={17}/>{group.name}<small>{group.nodes.length}</small></summary>
          <ul className="grid gap-3 lg:grid-cols-2">
            {group.nodes.map(item => (
              <li key={item.id} id={"ref-" + item.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <a className="break-words font-semibold text-violet-800 underline underline-offset-4 dark:text-violet-300"
                    href={item.source} target="_blank" rel="noopener noreferrer">
                    {item.reference} <ArrowUpRight aria-hidden="true" className="inline h-4 w-4" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <span className={"rounded px-2 py-1 text-xs font-medium " + (item.stage === "Internet-Draft"
                    ? "bg-amber-100 text-amber-950" : "bg-sky-100 text-sky-950")}>{item.stage}</span>
                </div>
                <h4 className="mt-3 font-semibold">{item.name}</h4>
                <p className="mt-1 mb-3 text-sm leading-relaxed">{item.description}</p>
                <span className="mt-auto text-xs text-slate-600 dark:text-slate-300">
                  Reviewed <time dateTime={item.reviewed}>{item.reviewed}</time>
                </span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
