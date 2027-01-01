import { referenceLinks } from "../pqc/metadata.js";
import { notePath } from "../sitePages.js";
import { BookmarkButton } from "./ReadingList";
import { comparisonFor } from "../comparisons.js";
import { ShareLink } from "./PageTools";
import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight, ArrowLeftRight, ChevronRight, Network } from "lucide-react";
import { noteHref, pageDetails } from "../topicPages.js";
import TopicBadge from "./TopicBadge";
import Notation from "./Notation";

function PageLinks({ title, items, showContext = false }) {
  if (!items.length) return null;
  return (
    <section className={showContext ? "page-links related-links" : "page-links"}>
      <h2>{title}</h2>
      <ul>
        {items.map(item => (
          <li key={item.href}>
            <a href={notePath(noteHref(item.tree, item.node.id))}>
              <span>{item.title}<TopicBadge node={item.node}/>
                {showContext && item.trail && <small>{item.trail.split(" › ").at(-1)}</small>}
              </span>
              <ChevronRight size={16} aria-hidden="true"/>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function TopicPage({ topic, list }) {
  const heading = useRef(null);
  const title = topic?.title ?? "Topic unavailable";
  useLayoutEffect(() => {
    const previous = document.title;
    document.title = title + " · Cryptography in a Nutshell";
    window.scrollTo(0, 0);
    heading.current.focus({ preventScroll: true });
    return () => { document.title = previous; };
  }, [title, topic]);

  const comparison = topic && comparisonFor(topic);
  const reference = topic && referenceLinks.get(topic.node.id);
  const data = topic && pageDetails(topic);
  const { parents, children, lesson, source, related, siblings } = data ?? {};
  return (
      <main className="page-inner">
        {topic && (
          <nav aria-label="Topic hierarchy">
            <a href="/#overview">Guide</a>
            {parents.map(parent => (
              <a key={parent.href} href={notePath(noteHref(parent.tree, parent.node.id))}>
                <ChevronRight size={14}/>{parent.title}
              </a>
            ))}
          </nav>
        )}
        <div className="page-columns">
          <article>
            <h1 ref={heading} tabIndex={-1}>{title}</h1>
            {!topic ? <p>This link has no matching entry. <a href="/#overview">Return to the guide</a></p> : (
              <>
                {topic.node.description && <p className="page-definition">{topic.node.description}</p>}
                <div className="page-actions">
                  <a href={"/" + topic.href}><Network size={16}/> View in map</a>
                  {comparison && <a href={"/" + comparison}><ArrowLeftRight size={16}/> Compare</a>}
                  {list && <BookmarkButton list={list} href={noteHref(topic.tree, topic.node.id)} title={title}/>}
                  {list && <ShareLink/>}
                  <TopicBadge node={topic.node}/>
                </div>
                {list?.temporary && <small role="status">Storage is unavailable. Bookmarks last until reload.</small>}
                {reference && <a className="pq-entry" href={reference}>
                  <span>Post-quantum cryptography</span><small>Technical reference</small><ArrowUpRight size={17}/>
                </a>}
                <Notation lesson={lesson} topic={topic}/>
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
            <PageLinks title="Related topics" items={related} showContext/>
            <PageLinks title="In the same section" items={siblings}/>
            {!parents.length && <a href="/#overview">Guide overview</a>}
          </aside>}
        </div>
      </main>
  );
}
