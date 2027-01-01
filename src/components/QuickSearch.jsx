import { routeKey } from "../sitePages.js";
import { useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Network, Search, X } from "lucide-react";
import { resolveTopic, searchTopics } from "../topicSearch.js";
import { noteHref } from "../topicPages.js";
import TopicBadge from "./TopicBadge";

const suggestions = ["primitives/aes", "Protocols/tls13", "primitives/hkdf",
  "signatures/ed25519", "asymmetric/mlkem"].map(path => resolveTopic("#topic/" + path));

export default function QuickSearch({ ref, onRepeat }) {
  const dialog = useRef(null);
  const field = useRef(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const results = useMemo(() => query.trim() ? searchTopics(query) : suggestions, [query]);
  const visible = results.slice(0, 12);
  const selected = visible[index];

  function open() {
    setQuery("");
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
    return () => {
      window.removeEventListener("keydown", shortcut);
      window.removeEventListener("hashchange", close);
    };
  }, []);

  useEffect(() => {
    if (dialog.current.open) document.getElementById("quick-option-" + index)?.scrollIntoView({ block: "nearest" });
  }, [index, query]);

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
      setIndex((index + step + visible.length) % visible.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      follow(selected, event.shiftKey);
    } else if (event.key === "ArrowRight" && !event.shiftKey && !event.ctrlKey && !event.metaKey &&
      event.target.selectionStart === query.length && event.target.selectionEnd === query.length) {
      event.preventDefault();
      setQuery(selected.title);
      const match = searchTopics(selected.title).findIndex(item => item.href === selected.href);
      setIndex(match >= 0 && match < 12 ? match : 0);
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
            value={query} onChange={event => { setQuery(event.target.value); setIndex(0); }}
            onKeyDown={navigate}/>
          <button aria-label="Close search" onClick={() => dialog.current.close()}><X size={19}/></button>
        </div>
        <p role="status" className="quick-count">
          {!query.trim() ? "Suggested topics" : !results.length ? "No matching topics" :
            results.length > visible.length ? "Top 12 of " + results.length + " matches" :
              results.length + (results.length === 1 ? " match" : " matches")}
        </p>
        <ul id="quick-results" role="listbox" aria-label="Matching topics">
          {visible.map((topic, i) => (
            <li key={topic.href} id={"quick-option-" + i} role="option" aria-selected={index === i}
              onMouseDown={event => event.preventDefault()} onClick={() => follow(topic, false)}>
              <div>
                <strong>{topic.title}</strong><TopicBadge node={topic.node}/>
                <small>{[topic.trail || "Map overview", topic.node.reference].filter(Boolean).join(" · ")}</small>
              </div>
              <ArrowUpRight size={16} aria-hidden="true"/>
            </li>
          ))}
        </ul>
        {!selected && <p className="quick-empty">Try a shorter name, an abbreviation or a document number such as RFC 5869.</p>}
        {selected && <div className="quick-footer">
          <span><kbd>↑ ↓</kbd> Select</span><span><kbd>→</kbd> Complete</span>
          <span><kbd>Enter</kbd> Read</span>
          <button onClick={() => follow(selected, true)} title="Shift + Enter">
            <Network size={16}/> View in map
          </button>
        </div>}
      </div>
    </dialog>
  );
}
