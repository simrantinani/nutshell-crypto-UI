import { notePath } from "../sitePages.js";
import { noteHref } from "../topicPages.js";
import { useState } from "react";
import { findTerms } from "../reader.js";
import { lookupLesson } from "../cheatsheets/lessons.js";

const pageSize = 8;

export default function Glossary({ query, onQuery, openLesson, onTopic }) {
  const [limit, setLimit] = useState(pageSize);
  const entries = findTerms(query);
  function filter(text) {
    setLimit(pageSize);
    onQuery(text);
  }

  return (
    <section aria-labelledby="glossary-title" className="my-12 border-t border-slate-300 pt-8">
      <h2 className="text-2xl font-bold" id="glossary-title">Glossary</h2>
      <p className="mt-2">Search by abbreviation, full name or meaning. Open a term in its map to see related topics.</p>
      <div className="my-4 flex flex-wrap items-center gap-3">
        <input type="search" aria-label="Search glossary" placeholder="Filter glossary"
          value={query} onChange={event => filter(event.target.value)}
          className="w-full min-w-0 rounded-lg border border-slate-400 bg-white px-3 py-2 text-slate-900 dark:bg-slate-900 dark:text-white sm:flex-1" />
        <span role="status">{entries.length} {entries.length === 1 ? "term" : "terms"}</span>
        {query && <button type="button" className="underline" onClick={() => filter("")}>Clear</button>}
      </div>
      {!entries.length && <p>No glossary match. Try a shorter phrase or search all topics in the sidebar.</p>}
      <dl className="term-list grid gap-3 lg:grid-cols-2">
        {entries.slice(0, limit).map(({ name, expansion, definition, source, topic }) => (
          <div className="flex flex-col rounded-xl border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-900" key={name}>
            <dt>
              <strong className="block text-lg">{name}</strong>
              <span className="text-sm font-semibold text-violet-800 dark:text-violet-300">{expansion}</span>
            </dt>
            <dd className="mt-2 flex flex-1 flex-col gap-3">
              <p>{definition}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <a className="font-semibold underline" href={notePath(noteHref(topic.tree, topic.node.id))}>Read page</a>
                <a className="font-semibold underline" href={topic.href}
                  onClick={event => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    if (window.location.hash !== topic.href) window.history.pushState(null, "", topic.href);
                    onTopic({ ...topic });
                  }}>View in map</a>
                {lookupLesson(topic.node.id) && (
                  <button type="button" className="font-semibold underline"
                    onClick={() => openLesson({ id: topic.node.id, fromGlossary: true })}>Open notes</button>
                )}
                <a className="underline" target="_blank" rel="noopener noreferrer" href={source.source}>{source.reference} ↗</a>
              </div>
            </dd>
          </div>
        ))}
      </dl>
      {entries.length > limit && (
        <button type="button" className="mt-4 rounded-lg border border-violet-400 px-4 py-2 font-semibold"
          onClick={() => setLimit(limit + pageSize)}>Show {Math.min(pageSize, entries.length - limit)} more terms</button>
      )}
    </section>
  );
}
