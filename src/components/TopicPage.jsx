import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, ChevronRight, Layers, Link2, Moon, Network, Sun } from "lucide-react";
import { noteHref, pageDetails } from "../topicPages.js";
import TopicBadge from "./TopicBadge";
import Notation from "./Notation";

function PageLinks({ title, items }) {
  if (!items.length) return null;
  return (
    <section className="page-links">
      <h2>{title}</h2>
      <ul>
        {items.map(item => (
          <li key={item.href}>
            <a href={noteHref(item.tree, item.node.id)}>
              <span>{item.title}<TopicBadge node={item.node}/></span>
              <ChevronRight size={16} aria-hidden="true"/>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ShareLink() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("copied");
    } catch {
      setStatus("select");
    }
  }
  return (
    <div className="share-note">
      <button onClick={copy} aria-live="polite">
        {status === "copied" ? <><Check size={16}/> Copied</> : <><Link2 size={16}/> Copy link</>}
      </button>
      {status === "select" && <input aria-label="Page link" readOnly value={window.location.href}
        autoFocus onFocus={event => event.target.select()}/>}
    </div>
  );
}

export default function TopicPage({ topic, darkMode, toggleTheme, children: textSize }) {
  const heading = useRef(null);
  const title = topic?.title ?? "Topic unavailable";
  useLayoutEffect(() => {
    const previous = document.title;
    document.title = title + " · Cryptography in a Nutshell";
    window.scrollTo(0, 0);
    heading.current.focus({ preventScroll: true });
    return () => { document.title = previous; };
  }, [title]);

  const data = topic && pageDetails(topic);
  const { parents, children, lesson, source, related, siblings } = data ?? {};
  return (
    <div className="topic-page">
      <header>
        <div className="page-inner">
          <a href="#overview" className="brand"><Layers size={27}/>Nutshell</a>
          {textSize}
          <button onClick={toggleTheme} aria-label="Toggle dark mode" aria-pressed={darkMode}>
            {darkMode ? <Sun size={20}/> : <Moon size={20}/>}
          </button>
        </div>
      </header>
      <main className="page-inner">
        {topic && (
          <nav aria-label="Topic hierarchy">
            <a href="#overview">Guide</a>
            {parents.map(parent => (
              <a key={parent.href} href={noteHref(parent.tree, parent.node.id)}>
                <ChevronRight size={14}/>{parent.title}
              </a>
            ))}
          </nav>
        )}
        <div className="page-columns">
          <article>
            <h1 ref={heading} tabIndex={-1}>{title}</h1>
            {!topic ? <p>This link has no matching entry. <a href="#overview">Return to the guide</a></p> : (
              <>
                <div className="page-actions">
                  <a href={topic.href}><Network size={16}/> View in map</a>
                  <ShareLink/>
                  <TopicBadge node={topic.node}/>
                </div>
                {topic.node.description && <p className="page-definition">{topic.node.description}</p>}
                <Notation lesson={lesson}/>
                {lesson && (
                  <>
                    <h2>{lesson.question}</h2>
                    <p>{lesson.answer}</p>
                    <p className="page-example">{lesson.example}</p>
                    <p>{lesson.limit}</p>
                  </>
                )}
                <PageLinks title="Topics in this section" items={children}/>
                {source && (
                  <section className="page-source">
                    <h2>Reference</h2>
                    <a href={source.source} target="_blank" rel="noopener noreferrer">
                      {source.reference} <ArrowUpRight size={16}/>
                    </a>
                    {source.stage && <span>{source.stage}</span>}
                    {source.reviewed && <small>Reviewed <time dateTime={source.reviewed}>{source.reviewed}</time></small>}
                  </section>
                )}
              </>
            )}
          </article>
          {topic && <aside>
            <PageLinks title="Related topics" items={related}/>
            <PageLinks title="In the same section" items={siblings}/>
            {!parents.length && <a href="#overview">Guide overview</a>}
          </aside>}
        </div>
      </main>
    </div>
  );
}
