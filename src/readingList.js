import { useCallback, useEffect, useRef, useState } from "react";
import { noteHref, resolveNote } from "./topicPages.js";

const storageKey = "nutshell.readingList";
const historyLimit = 20;

function canonical(href) {
  if (typeof href !== "string") return null;
  const item = resolveNote(href);
  return item ? noteHref(item.tree, item.node.id) : null;
}

function validEntries(items) {
  return Array.isArray(items) ? [...new Set(items.map(canonical).filter(Boolean))] : [];
}

export function parseList(value) {
  let data;
  try { data = JSON.parse(value); }
  catch { data = null; }
  return {
    saved: validEntries(data?.saved),
    recent: validEntries(data?.recent).slice(0, historyLimit),
    paused: data?.paused === true,
  };
}

export function updateList(list, action, href) {
  if (action === "clear") return { ...list, recent: [] };
  if (action === "pause") return { ...list, paused: !list.paused };
  const link = canonical(href);
  if (!link) return list;
  if (action === "bookmark") {
    const saved = list.saved.includes(link)
      ? list.saved.filter(item => item !== link) : [link, ...list.saved];
    return { ...list, saved };
  }
  if (action !== "visit" || list.paused || list.recent[0] === link) return list;
  const recent = [link, ...list.recent.filter(item => item !== link)].slice(0, historyLimit);
  return { ...list, recent };
}

function readList() {
  try { return parseList(localStorage.getItem(storageKey)); }
  catch { return { ...parseList(null), temporary: true }; }
}

export function useReadingList(pageHash) {
  const [list, setList] = useState(readList);
  // Keep the visit effect independent of list updates, including storage
  // events from other tabs. Only navigation should record a visit.
  const latest = useRef(list);
  const change = useCallback((action, href) => {
    const current = latest.current;
    const next = updateList(current, action, href);
    if (next === current) return;
    if (!current.temporary) {
      try { localStorage.setItem(storageKey, JSON.stringify(next)); }
      catch { next.temporary = true; }
    }
    latest.current = next;
    setList(next);
  }, []);

  useEffect(() => {
    function sync(event) {
      if (latest.current.temporary || (event.key !== storageKey && event.key !== null)) return;
      latest.current = readList();
      setList(latest.current);
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (pageHash.startsWith("#notes/")) change("visit", pageHash);
  }, [pageHash, change]);

  return { ...list, change };
}
