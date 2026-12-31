import TopicBadge from "./TopicBadge";
import React, { useRef, useState, useEffect } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronLeft, ChevronRight, ListTree, Network, Minus, Plus } from "lucide-react";
import RippleButton from "./RippleButton";
import * as maps from "../mindMaps.js";
import { lookupLesson } from "../cheatsheets/lessons.js";

// ────────────────────────────────────────────────────────────
// Animation variants
// ────────────────────────────────────────────────────────────
const containerVariants = {
  open: {
    opacity: 1,
    scale: 1,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.008,
    },
  },
  collapsed: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.0015 },
  },
};

const childVariants = {
  open: { opacity: 1, scale: 1 },
  collapsed: { opacity: 0, scale: 0.96 },
};

// ────────────────────────────────────────────────────────────
// Center selected child among siblings, preserving order
// ────────────────────────────────────────────────────────────
function getCenteredChildren(children, selectedId) {
  if (!selectedId) return children;
  const idx = children.findIndex(child => child.id === selectedId);
  if (idx === -1) return children;
  if (children.length === 1) return children;
  const reordered = [...children];
  const [selected] = reordered.splice(idx, 1);
  const centerIndex = Math.floor(children.length / 2);
  reordered.splice(centerIndex, 0, selected);
  return reordered;
}

function TopicLabel({ node }) {
  const label = <>{node.name}<TopicBadge node={node} /></>;
  const style = "rounded-theme border border-node-border bg-node-bg px-4 py-2.5 text-node-text";
  if (!node.description) return <span className={style + " inline-block"}>{label}</span>;
  return (
    <details className={style + " max-w-xs"}>
      <summary className="cursor-pointer">{label}</summary>
      <p className="mt-2 whitespace-normal text-left text-sm">{node.description}</p>
      {node.source && <a className="text-sm underline" href={node.source} target="_blank" rel="noopener noreferrer">{node.reference}</a>}
    </details>
  );
}

// ────────────────────────────────────────────────────────────
// Tree Node with per-level selected state
// ────────────────────────────────────────────────────────────
function TreeNode({
  node,
  expandedSet,
  setExpandedSet,
  openCheatSheet,
  isRoot = false,
  parentId = null,
  outline = false,
  level = 0,
  selectedNodes,
  setSelectedNodes,
  containerRef,
}) {
  const nodeStyle = getNodeStyle(level);
  const hasChildren = Array.isArray(node.nodes) && node.nodes.length > 0;
  const isLeaf = !hasChildren;
  const expanded = expandedSet.has(node.id);
  const isActive = !isLeaf && (
    (parentId && selectedNodes[parentId] === node.id) ||
    (isRoot && expandedSet.has(node.id)));
  const nodeRef = useRef(null);
useEffect(() => {
  if (outline || !isActive || !nodeRef.current || !containerRef.current) return;

  const node = nodeRef.current;
  const container = containerRef.current;

  const timer = setTimeout(() => {
    if (container.contains(document.activeElement) && !node.contains(document.activeElement)) return;
    const nodeRect = node.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const nodeCenter = nodeRect.left + nodeRect.width / 2;
    const containerCenter = containerRect.left + containerRect.width / 2;

    const scrollLeft = container.scrollLeft + (nodeCenter - containerCenter);

    container.scrollTo({
      left: scrollLeft,
      behavior: "smooth",
    });
  }, 20);
  return () => clearTimeout(timer);
}, [isActive, containerRef, outline]);



  const handleNodeClick = () => {
    if (isLeaf) {
      openCheatSheet(node);
      return;
    }
    setSelectedNodes(prev => ({
      ...prev,
      [parentId || "__root"]: node.id,
    }));

    setExpandedSet(prev => {
      const newSet = new Set(prev);

      if (parentId) {
        const siblings = node._siblings || [];
        siblings.forEach((siblingId) => {
          if (siblingId !== node.id) {
            newSet.delete(siblingId);
          }
        });
      }

      if (newSet.has(node.id)) {
        if (isRoot) {
          return new Set();
        }
        newSet.delete(node.id);
      } else {
        newSet.add(node.id);
      }
      return newSet;
    });
  };

  // The selected child ID for THIS node's children
  const selectedChildId = selectedNodes[node.id] || null;

  if (outline) {
    const Icon = isLeaf ? BookOpen : ChevronRight;
    return (
      <div className={isRoot ? "outline-root" : "outline-entry"}>
        {!isRoot && <div data-topic={node.id} tabIndex={-1}>
          {isLeaf && !lookupLesson(node.id) ? <TopicLabel node={node}/> : (
            <button className="outline-trigger" aria-expanded={hasChildren ? expanded : undefined}
              onClick={handleNodeClick}>
              <Icon size={16} aria-hidden="true"/>
              <span>{node.name}<TopicBadge node={node}/></span>
              {hasChildren && <small>{node.nodes.length}</small>}
            </button>
          )}
          {expanded && node.showDescription && node.description && <p>{node.description}</p>}
        </div>}
        {expanded && hasChildren &&
          <div className="outline-children">
            {node.nodes.map(child =>
              <TreeNode key={child.id} node={child} parentId={node.id} level={level + 1}
                outline expandedSet={expandedSet} setExpandedSet={setExpandedSet}
                selectedNodes={selectedNodes} setSelectedNodes={setSelectedNodes}
                openCheatSheet={openCheatSheet} containerRef={containerRef}/>
            )}
          </div>}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center relative transition-all duration-100 ease-in-out min-w-0">
      <div ref={nodeRef} data-topic={isRoot ? undefined : node.id} tabIndex={-1} className="w-max max-w-[min(16rem,75vw)] rounded-xl focus-within:ring-2 focus-within:ring-violet-500 focus-within:ring-offset-2">
        {isRoot ? (
          <div className="rounded-2xl bg-teal-500/15 p-1.5">
            <RippleButton
              aria-expanded={hasChildren ? expanded : undefined}
              onClick={handleNodeClick}
              rippleColor="rgba(255,255,255,0.3)"
              className="rounded-xl px-4 py-3 font-semibold text-white bg-teal-700 hover:bg-teal-800"
            >
              {hasChildren && <span aria-hidden="true" className="mr-2">{expanded ? "−" : "+"}</span>}
             <span title={node.description || ""}>
  {node.name}
</span>

            </RippleButton>
          </div>
        ) : isLeaf && !lookupLesson(node.id) ? (
          <TopicLabel node={node} />
        ) : (
          <RippleButton
            aria-expanded={hasChildren ? expanded : undefined} onClick={handleNodeClick}
            rippleColor="rgba(124, 58, 237, 0.12)"
className={`rounded-theme px-4 py-2.5
  text-base font-medium
  border shadow-soft
  active:scale-[0.97] focus:outline-none focus:ring-2 focus:ring-node-ring/40
  ${isActive
    ? "bg-primary text-white border-primary ring-2 ring-primary-dark/40 shadow-md"
    : isLeaf
      ? "bg-node-bg text-node-text border-node-border underline"
      : "bg-node-bg text-node-text border-node-border"
  }
  hover:bg-node-hover hover:text-primary hover:border-primary
`}

          >
    <span title={node.description || ""}>
  {node.name}
</span>

          </RippleButton>
        )}
        {expanded && node.showDescription && node.description && (
          <p className="mt-2 max-w-[min(16rem,75vw)] whitespace-normal text-left text-sm">
            {node.description}
          </p>
        )}
      </div>

      <AnimatePresence initial={false}>
        {expanded && hasChildren && (
          <Motion.div
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={containerVariants}
            className="flex flex-col items-center  min-w-0"
          >
            <Motion.div className="w-0.5 bg-node-connection" style={{ height: "1.8rem" }} />
            <Motion.div className="w-full flex flex-col items-center  min-w-0">
              <Motion.div className="w-full h-0.5 bg-child-connection rounded-full" />
              <div
                className="flex flex-row mt-1.5 inline-flex"
                style={{
                  gap: nodeStyle.gap,
                  flexWrap: nodeStyle.flexWrap,
                  justifyContent: nodeStyle.justifyContent || "center",
                  minWidth: 0,
                  maxWidth: "100%",
                }}
              >
                {getCenteredChildren(node.nodes, selectedChildId).map((child) => {
                  const isSelected = child.id === selectedChildId;
                  return (
                    <Motion.div
                      key={child.id}
                      variants={childVariants}
                      transition={{ duration: 0.0015, ease: "easeOut" }}
                      className="flex shrink-0 flex-col items-center"
                      style={{
                        zIndex: isSelected ? 2 : 1,
                      }}
                    >
                      <div className="w-0.5 h-4 bg-gradient-to-b from-accent to-primary" />
                      <TreeNode
                        node={{ ...child, _siblings: node.nodes.map(n => n.id) }}
                        expandedSet={expandedSet}
                        setExpandedSet={setExpandedSet}
                        openCheatSheet={openCheatSheet}
                        parentId={node.id}
                        level={level + 1}
                        selectedNodes={selectedNodes}
                        setSelectedNodes={setSelectedNodes}
                        containerRef={containerRef}
                      />
                    </Motion.div>
                  );
                })}
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
function getNodeStyle(level = 0) {
  if (level === 0) { // Root
    return {
      gap: "2rem",
      fontSize: "1.3rem",
      padding: "0.75rem 0.7",
      flexWrap: "nowrap",
    };
  }
  if (level === 1) { // Children of root
    return {
      gap: "1rem",
      fontSize: "1.2rem",
      padding: "0.68rem 0.5rem",
      flexWrap: "nowrap",
    };
  }

  // Further levels
  return {
    gap: "2rem",
    fontSize: "1rem",
    padding: "0.4rem 0.4rem",
    flexWrap: "nowrap",
  };
}

// ────────────────────────────────────────────────────────────
// Main Component
// ────────────────────────────────────────────────────────────
function DiagramScroll({ container, tree }) {
  const [edges, setEdges] = useState({ left: false, right: false });
  useEffect(() => {
    const board = container.current;
    function measure() {
      setEdges({
        left: board.scrollLeft > 1,
        right: board.scrollWidth - board.clientWidth - board.scrollLeft > 1,
      });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(board);
    observer.observe(tree.current);
    board.addEventListener("scroll", measure);
    return () => {
      observer.disconnect();
      board.removeEventListener("scroll", measure);
    };
  }, [container, tree]);

  function pan(direction) {
    const board = container.current;
    board.scrollBy({ left: direction * board.clientWidth * 0.75 });
  }

  if (!edges.left && !edges.right) return null;
  return (
    <div className="pan-controls">
      <button aria-label="Scroll diagram left" disabled={!edges.left} onClick={() => pan(-1)}><ChevronLeft size={18}/></button>
      <button aria-label="Scroll diagram right" disabled={!edges.right} onClick={() => pan(1)}><ChevronRight size={18}/></button>
    </div>
  );
}

export default function AutoTreeDOM({ raw, openCheatSheet, destination }) {
  const bar = useRef(null);
  const target = destination && maps[destination.tree] === raw ? destination : null;
  const containerRef = useRef(null);
  const treeRef = useRef(null);
  const [expandedSet, setExpandedSet] = useState(new Set());
  const [diagram, setDiagram] = useState(false);
  // Per-level selected nodes
  const [selectedNodes, setSelectedNodes] = useState({});

  useEffect(() => {
    setExpandedSet(new Set());
    setSelectedNodes({});
  }, [raw]);

  // Reveal the entire path in one update, including previously collapsed maps.
  const [pending, setPending] = useState(null);
  const [pathKey, setPathKey] = useState("");
  useEffect(() => {
    if (!target) return;
    const path = [...target.ancestors, target.node.id];
    setExpandedSet(new Set(target.node.nodes?.length ? path : target.ancestors));
    setSelectedNodes(Object.fromEntries(target.ancestors.map((id, index) => [id, path[index + 1]])));
    setPathKey(target.href);
    setPending(target);
  }, [target]);

  useEffect(() => {
    if (!pending || pending !== target) return;
    const label = pending.node === raw ? bar.current : treeRef.current?.querySelector('[data-topic="' + CSS.escape(pending.node.id) + '"]');
    if (!label) return;
    const detail = label.querySelector("details");
    if (detail) detail.open = true;
    const focus = label.querySelector("button, summary") || label;
    focus.focus({ preventScroll: true });
    label.scrollIntoView({ block: "center", inline: "center" });
    setPending(null);
  }, [pending, target, raw]);

  const expanded = expandedSet.has(raw.id);
  const graph = expanded && diagram;
  useEffect(() => {
    if (!graph || containerRef.current.contains(document.activeElement)) return;
    const board = containerRef.current;
    board.scrollLeft = (board.scrollWidth - board.clientWidth) / 2;
  }, [graph]);

  function toggleMap() {
    setExpandedSet(expanded ? new Set() : new Set([raw.id]));
    setSelectedNodes({});
  }

  return (
    <section className="topic-map" aria-label={raw.name}>
      <div className="map-bar">
        <button ref={bar} className="map-title" aria-expanded={expanded} onClick={toggleMap}
          data-topic={raw.id}>
          <Network size={19} aria-hidden="true"/>
          <span>{raw.name}</span>
          <small>{raw.nodes.length} entries</small>
          {expanded ? <Minus size={18}/> : <Plus size={18}/>}
        </button>
        {expanded &&
          <div role="group" className="view-choice" aria-label="Topic view">
            <button aria-pressed={!diagram} onClick={() => setDiagram(false)}><ListTree size={16}/>Outline</button>
            <button aria-pressed={diagram} onClick={() => setDiagram(true)}><Network size={16}/>Diagram</button>
          </div>}
      </div>
      {graph && <DiagramScroll container={containerRef} tree={treeRef}/>}
      {expanded && <div ref={containerRef} className={graph ? "map-board overflow-x-auto py-6" : "outline-board"}>
      <div ref={treeRef} className={graph ? "w-max mx-auto" : undefined}>
        <TreeNode
          outline={!graph}
          key={pathKey}
          node={raw}
          expandedSet={expandedSet}
          setExpandedSet={setExpandedSet}
          openCheatSheet={openCheatSheet}
          isRoot={true}
          level={0}
          selectedNodes={selectedNodes}
          setSelectedNodes={setSelectedNodes}
          containerRef={containerRef}
        />
      </div>
      </div>}
    </section>
  );
}
