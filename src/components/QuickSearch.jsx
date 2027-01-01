import { routeKey } from "../sitePages.js";
import { useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import * as maps from "../mindMaps.js";
import { ArrowUpRight, ChevronLeft, ChevronRight, FileText, Network, Search, X } from "lucide-react";
import { resolveTopic, searchTopics } from "../topicSearch.js";
import { noteHref } from "../topicPages.js";
import TopicBadge from "./TopicBadge";

const pageSize = 12;
const suggestions = ["primitives/aes", "Protocols/tls13", "primitives/hkdf",
  "signatures/ed25519", "asymmetric/mlkem"].map(path => resolveTopic("#topic/" + path));

export default function QuickSearch({ ref, onRepeat }) {
  const dialog = useRef(null);
  const field = useRef(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [scope, setScope] = useState("");
  const [inMap, setInMap] = useState(false);
  const matches = useMemo(() => query.trim() ? searchTopics(query) : suggestions, [query]);
  const counts = new Map();
  for (const item of matches) counts.set(item.tree, (counts.get(item.tree) ?? 0) + 1);
  if (scope && !counts.has(scope)) counts.set(scope, 0);
  const results = scope ? matches.filter(item => item.tree === scope) : matches;
  const start = Math.floor(index / pageSize) * pageSize;
  const visible = results.slice(start, start + pageSize);
  const selected = results[index];
  const range = visible.length === 1 ? String(start + 1) : (start + 1) + "–" + (start + visible.length);

  function open() {
    setQuery("");
    setScope("");
    setInMap(false);
    setIndex(0);
    dialog.current.showModal();
    field.current.focus();
  }

  useImperativeHandle(ref, () => ({ open }), []);

  useEffect(() => {
    function shortcut(event) {
      const command = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      const slash = event.key === "/" && !event.ctrlKey && !event.metaKey &&
        !event.target.closest("input, textarea, select, [contenteditable]") &&
        document.querySelector(".topic-page");
      if ((!command && !slash) || event.altKey || event.isComposing || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      open();
    }
    const close = () => dialog.current?.close();
    window.addEventListener("keydown", shortcut);
    window.addEventListener("hashchange", close);
    window.addEventListener("popstate", close);
    return () => {
      window.removeEventListener("keydown", shortcut);
      window.removeEventListener("hashchange", close);
      window.removeEventListener("popstate", close);
    };
  }, []);

  useEffect(() => {
    if (dialog.current.open) document.getElementById("quick-option-" + index)?.scrollIntoView({ block: "nearest" });
  }, [index, query, scope]);

  function follow(topic, map) {
    const href = map ? topic.href : noteHref(topic.tree, topic.node.id);
    dialog.current.close();
    if (routeKey(location) === href) onRepeat(topic, map);
    else location.hash = href;
  }

  function navigate(event) {
    if (event.nativeEvent.isComposing || !selected) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setIndex((index + step + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      follow(selected, event.shiftKey || inMap);
    } else if (event.key === "ArrowRight" && !event.shiftKey && !event.ctrlKey && !event.metaKey &&
      event.target.selectionStart === query.length && event.target.selectionEnd === query.length) {
      event.preventDefault();
      setQuery(selected.title);
      const match = searchTopics(selected.title).filter(item => !scope || item.tree === scope).findIndex(item => item.href === selected.href);
      setIndex(match >= 0 ? match : 0);
    }
  }

  return (
    <dialog id="quick-search" className="quick-search" ref={dialog} aria-label="Find a topic"
      onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
      <div>
        <div className="quick-field">
          <Search size={20} aria-hidden="true"/>
          <input ref={field} type="text" role="combobox" aria-label="Find a topic"
            aria-autocomplete="list" aria-controls="quick-results" aria-expanded="true"
            aria-activedescendant={selected ? "quick-option-" + index : undefined}
            placeholder="Topic, acronym or standard" autoComplete="off" spellCheck={false}
            value={query} onChange={event => { setQuery(event.target.value); setIndex(0); if (!event.target.value.trim()) setScope(""); }}
            onKeyDown={navigate}/>
          <button aria-label="Close search" onClick={() => dialog.current.close()}><X size={19}/></button>
        </div>
        <div className="quick-tools">
          <div className="quick-mode" role="group" aria-label="Open results in">
            <button aria-pressed={!inMap} onClick={() => setInMap(false)}>
              <FileText size={15}/>Read
            </button>
            <button aria-pressed={inMap} onClick={() => setInMap(true)} title="Shift + Enter">
              <Network size={15}/>Map
            </button>
          </div>
          {query.trim() && (counts.size > 1 || scope) &&
            <select aria-label="Filter by topic map" value={scope}
              onChange={event => { setScope(event.target.value); setIndex(0); }}>
              <option value="">All maps ({matches.length})</option>
              {Array.from(counts, ([tree, count]) =>
                <option key={tree} value={tree}>{maps[tree].name} ({count})</option>)}
            </select>}
        </div>
        <ul id="quick-results" role="listbox" aria-label="Matching topics">
          {visible.map((topic, i) => (
            <li key={topic.href} id={"quick-option-" + (start + i)} role="option"
              aria-posinset={start + i + 1} aria-setsize={results.length} aria-selected={index === start + i}
              onMouseDown={event => event.preventDefault()} onClick={() => follow(topic, inMap)}>
              <div>
                <strong>{topic.title}</strong><TopicBadge node={topic.node}/>
                <small>{[topic.trail || "Map overview", topic.node.reference].filter(Boolean).join(" · ")}</small>
              </div>
              {inMap ? <Network size={16} aria-hidden="true"/> : <ArrowUpRight size={16} aria-hidden="true"/>}
            </li>
          ))}
        </ul>
        {!selected && <p className="quick-empty">{scope ? "No matches in this map." :
          "Try a shorter name, an abbreviation or a document number such as RFC 5869."}
          {scope && <button onClick={() => setScope("")}>Search all maps</button>}
        </p>}
        <div className="quick-footer">
          <p role="status" className="quick-count">
            {!query.trim() ? "Suggested topics" : !results.length ? "No matching topics" :
              results.length > pageSize ? range + " of " + results.length :
                results.length + (results.length === 1 ? " match" : " matches")}
          </p>
          {selected && <span><kbd>↑ ↓</kbd> Select · <kbd>→</kbd> Complete · <kbd>Enter</kbd> {inMap ? "Map" : "Read"}</span>}
          {results.length > pageSize && <div className="quick-pages">
            <button aria-label="Previous results" disabled={!start}
              onClick={() => setIndex(start - pageSize)}><ChevronLeft size={18}/></button>
            <button aria-label="Next results" disabled={start + pageSize >= results.length}
              onClick={() => setIndex(start + pageSize)}><ChevronRight size={18}/></button>
          </div>}
        </div>
      </div>
    </dialog>
  );
}
