import { notePath } from "../sitePages.js";
import { useLayoutEffect, useRef, useState } from "react";
import { Bookmark, History, Search } from "lucide-react";
import { resolveNote } from "../topicPages.js";
import TopicBadge from "./TopicBadge";

export function BookmarkButton({ list, href, title }) {
  const saved = list.saved.includes(href);
  return (
    <button type="button" className="bookmark" aria-pressed={saved}
      aria-label={"Bookmark " + title} title={saved ? "Remove bookmark" : "Bookmark topic"}
      onClick={() => list.change("bookmark", href)}>
      <Bookmark size={16} fill={saved ? "currentColor" : "none"}/>
      <span>{saved ? "Saved" : "Save"}</span>
    </button>
  );
}

export default function ReadingList({ list, openSearch }) {
  const heading = useRef(null);
  const [tab, setTab] = useState(list.saved.length || !list.recent.length ? "saved" : "recent");
  const [filter, setFilter] = useState("");
  useLayoutEffect(() => {
    const previous = document.title;
    document.title = "Reading list · Cryptography in a Nutshell";
    window.scrollTo(0, 0);
    heading.current.focus({ preventScroll: true });
    return () => { document.title = previous; };
  }, []);

  const query = filter.trim().toLowerCase();
  const items = list[tab].filter(href => {
    const topic = resolveNote(href);
    return [topic.title, topic.trail, topic.node.reference].join(" ").toLowerCase().includes(query);
  });

  return (
    <main className="page-inner reading-list">
      <nav aria-label="Reading list navigation"><a href="#overview">← Guide</a></nav>
      <h1 tabIndex={-1} ref={heading}>Reading list</h1>
      <p role="status">{list.temporary ? "Storage is unavailable. Changes last until you reload." :
        "Bookmarks and reading history are stored in this browser."}</p>
      <div className="list-switch" role="group" aria-label="Reading list view">
        <button aria-pressed={tab === "saved"} onClick={() => { setTab("saved"); setFilter(""); }}>
          <Bookmark size={17}/> Bookmarks <span>{list.saved.length}</span>
        </button>
        <button aria-pressed={tab === "recent"} onClick={() => { setTab("recent"); setFilter(""); }}>
          <History size={17}/> Recently viewed <span>{list.recent.length}</span>
        </button>
      </div>
      {tab === "recent" &&
        <div className="history-settings">
          <label><input type="checkbox" checked={!list.paused} onChange={() => list.change("pause")}/>
            Remember the last 20 topics</label>
          {list.recent.length > 0 && <button onClick={() => list.change("clear")}>Clear history</button>}
        </div>}
      {list[tab].length > 0 &&
        <label className="list-filter"><Search size={17}/>
          <input type="search" aria-label="Filter reading list" placeholder="Filter reading list"
            value={filter} onChange={event => setFilter(event.target.value)}/>
        </label>}
      {items.length > 0 ? (
        <ul>
          {items.map(href => {
            const { title, trail, node } = resolveNote(href);
            return (
              <li key={href}>
                <a href={notePath(href)}><strong>{title}</strong><TopicBadge node={node}/>
                  <small>{[trail || "Map overview", node.reference].filter(Boolean).join(" · ")}</small>
                </a>
                <BookmarkButton list={list} href={href} title={title}/>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="list-empty">
          {list[tab].length ? <p>No matching topics. <button onClick={() => setFilter("")}>Clear filter</button></p> :
            <>
              <p>{tab === "saved" ? "Select Save on a topic page to bookmark it here." :
                list.paused ? "Reading history is paused." : "Topics you open will appear here."}</p>
              <button onClick={openSearch}>Find a topic</button>
            </>}
        </div>
      )}
    </main>
  );
}
