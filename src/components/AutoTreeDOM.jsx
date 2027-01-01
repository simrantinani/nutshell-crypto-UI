import { notePath } from "../sitePages.js";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FileText, BookOpen, ChevronRight, ListTree, Network, Minus, Plus } from "lucide-react";
import { noteHref } from "../topicPages.js";
import TopicBadge from "./TopicBadge";
import Diagram from "./Diagram";
import * as maps from "../mindMaps.js";
import { lookupLesson } from "../cheatsheets/lessons.js";

const names = new Map(Object.entries(maps).map(([name, root]) => [root, name]));

function PageLink({ tree, node }) {
  return (
    <a className="read-topic" title="Read topic page" href={notePath(noteHref(tree, node.id))}
      aria-label={"Read page for " + node.name}><FileText size={16}/><span>Read</span></a>
  );
}

function TopicLabel({ node }) {
  const label = <>{node.name}<TopicBadge node={node} /></>;
  if (!node.description) return <span className="inline-block">{label}</span>;
  return (
    <details>
      <summary className="cursor-pointer">{label}</summary>
      <p className="mt-2 whitespace-normal text-left text-sm">{node.description}</p>
      {node.source && <a className="text-sm underline" href={node.source} target="_blank" rel="noopener noreferrer">{node.reference}</a>}
    </details>
  );
}

function TreeNode({ node, root = false, view }) {
  const { diagram, expandedSet, toggle, openCheatSheet } = view;
  const branch = Boolean(node.nodes?.length);
  const expanded = expandedSet.has(node.id);
  const Icon = branch ? ChevronRight : BookOpen;
  const kind = diagram ? "branch" : "outline";
  return (
    <div className={kind + (root ? "-root" : "-entry")}>
      {(!root || diagram) && (
        <div className={kind + "-label"} data-topic={root ? undefined : node.id}
          aria-current={view.current === node ? "location" : undefined} tabIndex={-1}>
          {!branch && !lookupLesson(node.id) ? <TopicLabel node={node}/> : (
            <button className={kind + "-trigger"} aria-expanded={branch ? expanded : undefined}
              title={node.description || undefined}
              onClick={() => branch ? toggle(node.id) : openCheatSheet(node)}>
              <Icon size={16} aria-hidden="true"/>
              <span>{node.name}<TopicBadge node={node}/></span>
              {branch && !root && <small>{node.nodes.length}</small>}
            </button>
          )}
          {!root && <PageLink tree={view.tree} node={node}/>}
          {expanded && node.showDescription && node.description && <p>{node.description}</p>}
        </div>
      )}
      {expanded && branch &&
        <div className={kind + "-children"}>
          {node.nodes.map(child => <TreeNode key={child.id} node={child} view={view}/>)}
        </div>}
    </div>
  );
}

export default function AutoTreeDOM({ raw, openCheatSheet, destination }) {
  const bar = useRef(null);
  const tree = useRef(null);
  const target = destination && maps[destination.tree] === raw ? destination : null;
  const [expandedSet, setExpandedSet] = useState(new Set());
  const viewKey = "nutshell.diagram." + names.get(raw);
  const [diagram, setDiagram] = useState(() => {
    try { return localStorage.getItem(viewKey) === "true"; }
    catch { return false; }
  });
  function chooseView(next) {
    setDiagram(next);
    try { localStorage.setItem(viewKey, String(next)); }
    catch { /* Keep the selected view for this visit. */ }
  }
  const [pending, setPending] = useState(null);
  const expanded = expandedSet.has(raw.id);

  useEffect(() => {
    if (!target) return;
    const path = new Set(target.ancestors);
    if (target.node.nodes?.length) path.add(target.node.id);
    setExpandedSet(path);
    setPending(target);
  }, [target]);

  useLayoutEffect(() => {
    if (!pending || pending !== target) return;
    const label = pending.node === raw ? bar.current :
      tree.current?.querySelector('[data-topic="' + CSS.escape(pending.node.id) + '"]');
    if (!label) return;
    const detail = label.querySelector("details");
    if (detail) detail.open = true;
    const focus = label.querySelector("button, summary") || label;
    focus.focus({ preventScroll: true });
    // Wait for the diagram to measure any newly opened description.
    const frame = requestAnimationFrame(() => {
      label.scrollIntoView({ block: "center", inline: "center" });
      setPending(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [pending, target, raw]);

  function toggle(id) {
    if (id === raw.id) {
      if (expanded) bar.current.focus({ preventScroll: true });
      setExpandedSet(expanded ? new Set() : new Set([id]));
      return;
    }
    const next = new Set(expandedSet);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpandedSet(next);
  }

  const content = <div ref={tree} key={target?.href}>
    <TreeNode root node={raw} view={{ tree: names.get(raw), diagram, expandedSet, toggle, openCheatSheet, current: target?.node }}/>
  </div>;

  return (
    <section className="topic-map" aria-label={raw.name}>
      <div className="map-bar">
        <button ref={bar} className="map-title" aria-expanded={expanded} onClick={() => toggle(raw.id)}
          data-topic={raw.id}>
          <Network size={19} aria-hidden="true"/>
          <span>{raw.name}</span>
          <small>{raw.nodes.length} entries</small>
          {expanded ? <Minus size={18}/> : <Plus size={18}/>}
        </button>
        <PageLink tree={names.get(raw)} node={raw}/>
        {expanded &&
          <div role="group" className="view-choice" aria-label="Topic view">
            <button aria-pressed={!diagram} onClick={() => chooseView(false)}><ListTree size={16}/>Outline</button>
            <button aria-pressed={diagram} onClick={() => chooseView(true)}><Network size={16}/>Diagram</button>
          </div>}
      </div>
      {expanded && (diagram
        ? <Diagram name={raw.name}>{content}</Diagram>
        : <div className="outline-board">{content}</div>)}
    </section>
  );
}
