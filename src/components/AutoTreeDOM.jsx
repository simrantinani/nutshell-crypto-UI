import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import UiButton from "./UiButton";
import { Expand, Minimize2 } from "lucide-react";
import RippleButton from "./RippleButton";
import CheatSheet from "./CheatSheet";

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
  level = 0,
  selectedNodes,
  setSelectedNodes,
  containerRef,
}) {
  const nodeStyle = getNodeStyle(level);
  const hasChildren = Array.isArray(node.nodes) && node.nodes.length > 0;
  const isLeaf = !hasChildren;
  const expanded = expandedSet.has(node.id);
const isActive =
  (parentId && selectedNodes[parentId] === node.id) ||
  (isRoot && expandedSet.has(node.id));
const nodeRef = useRef(null);

  let rippleColor = "rgb(251, 207, 232, 0.5)";
  if (expanded) rippleColor = "rgba(236, 72, 153, 0.4)";
  else if (!isLeaf) rippleColor = "rgba(192, 132, 252, 0.4)";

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

useEffect(() => {
  if (isActive && nodeRef.current && containerRef?.current) {
    const nodeRect = nodeRef.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();
    const nodeCenter = nodeRect.left + nodeRect.width / 2;
    const containerCenter = containerRect.left + containerRect.width / 2;
    containerRef.current.scrollTo({
      left: containerRef.current.scrollLeft + (nodeCenter - containerCenter),
      behavior: 'smooth'
    });
  }
}, [isActive, containerRef]);



  return (
    <div className="flex flex-col items-center relative transition-all duration-100 ease-in-out  min-w-0">
      <div ref={nodeRef}>

      <RippleButton
        onClick={handleNodeClick}
        rippleColor={rippleColor}
        style={{ fontSize: nodeStyle.fontSize, padding: nodeStyle.padding }}
        className={`
          relative rounded-2xl px-3 py-2 
          font-inter font-medium text-base tracking-tight
          shadow-[0_8px_36px_0_rgba(236,72,153,0.09)]
          shadow-[0_1.5px_0px_#fff,0_2px_10px_rgba(236,72,153,0.17)]
          border border-white/40
          text-fuchsia-700
          backdrop-blur-[4px]
          transition-all duration-200
          hover:scale-105 hover:shadow-[0_12px_48px_rgba(236,72,153,0.15)]
          active:scale-98
          focus:ring-4 focus:ring-pink-300/40
  ${isActive
    ? "bg-blue-500 text-fuchsia-900 ring-2 ring-pink-500"
    : "bg-gradient-to-br from-white/85 via-fuchsia-100 to-pink-400"}
          after:absolute after:left-2 after:right-2 after:bottom-1 after:h-0.5 after:bg-white/40 after:rounded-full after:blur-[1.5px] after:opacity-60
        `}
      >
        {node.name}
      </RippleButton>
</div>

      <AnimatePresence initial={false}>
        {expanded && hasChildren && (
          <motion.div
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={containerVariants}
            className="flex flex-col items-center  min-w-0"
          >
            <motion.div className="w-0.5 bg-gradient-to-b from-pink-400 to-purple-500" style={{ height: "1.8rem" }} />
            <motion.div className="w-full flex flex-col items-center  min-w-0">
              <motion.div className="w-full h-0.5 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full" />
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
                    <motion.div
                      key={child.id}
                      variants={childVariants}
                      transition={{ duration: 0.0015, ease: "easeOut" }}
                      className="flex flex-col items-center min-w-0"
                      style={{
                        zIndex: isSelected ? 2 : 1,
                      }}
                    >
                      <div className="w-0.5 h-4 bg-gradient-to-b from-pink-400 to-purple-500" />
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
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// Helper: Recursively collect all IDs in the tree
// ────────────────────────────────────────────────────────────
function getAllIds(node) {
  let ids = [node.id];
  if (node.nodes) node.nodes.forEach(child => { ids = ids.concat(getAllIds(child)); });
  return ids;
}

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
export default function AutoTreeDOM({ raw }) {
  const containerRef = useRef(null);
  const treeRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [expandedSet, setExpandedSet] = useState(new Set());
  const [cheatSheetNode, setCheatSheetNode] = useState(null);
  const [recentlyCollapsed, setRecentlyCollapsed] = useState(false);
  // Per-level selected nodes
  const [selectedNodes, setSelectedNodes] = useState({});

  useEffect(() => {
    setExpandedSet(new Set());
    setCheatSheetNode(null);
    setSelectedNodes({});
  }, [raw]);

  // Auto-scale logic
// Only auto-scale if the tree is expanded
useEffect(() => {
  function fitTree() {
    if (!containerRef.current || !treeRef.current) return;
    const containerWidth = containerRef.current.offsetWidth;
const treeWidth   = treeRef.current.getBoundingClientRect().width; // already scaled

    const minScale = 1;
    const maxScale = 1;
    // If the tree is only root, don't scale
    if (expandedSet.size === 0) {
      setScale(1);
      return;
    }
    const scaleFactor = containerWidth / treeWidth;
    const newScale = Math.max(minScale, Math.min(maxScale, scaleFactor));
    setScale(newScale);
  }
  fitTree();
  window.addEventListener("resize", fitTree);
  return () => window.removeEventListener("resize", fitTree);
}, [raw, expandedSet, selectedNodes]);


  const triggerExpand = () => {
    setExpandedSet(new Set(getAllIds(raw)));
  };

  const triggerCollapse = () => {
    setExpandedSet(new Set());
    setRecentlyCollapsed(true);
    setTimeout(() => setRecentlyCollapsed(false), 150);
  };

  const openCheatSheet = (node) => setCheatSheetNode(node);
  const closeCheatSheet = () => setCheatSheetNode(null);

  const allIds = getAllIds(raw);
  const expandedIds = Array.from(expandedSet);
  const isAnyExpanded = expandedIds.length > 0;
  const isFullyExpanded = expandedIds.length === allIds.length;

  if (cheatSheetNode) {
    return (
      <CheatSheet node={cheatSheetNode} onBack={closeCheatSheet} />
    );
  }

  return (
    <div
      ref={containerRef}
  className="w-full min-w-[500px] overflow-x-auto relative flex flex-col py-5 px-0.5"
      style={{ background: "rgb(0,255,0)" }} // light green, adjust as you like

    >
      <style>{`px-0
        .ripple {
          position: absolute;
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 600ms linear;
          opacity: 0.75;
          pointer-events: none;
        }
        @keyframes ripple { to { transform: scale(4); opacity: 0; } }
      `}</style>

      {/* Collapse All Button */}
      {isAnyExpanded && !recentlyCollapsed && (
        <div className="absolute bottom-2 right-2 z-10">
          <UiButton
            onClick={triggerCollapse}
            className="w-3 h-3 flex items-center justify-center absolute bottom-2 right-0 z-10 !p-0"
            title="Collapse All"
          >
            <Minimize2 className="w-6 h-6" />
          </UiButton>
        </div>
      )}

        <div 
          ref={treeRef}
          className="min-w-fit  mx-auto"

style={{
    transform: `scale(${scale})`,
    transformOrigin: "center left",
    transition: "transform 0.3s",
  }}
        >
          <TreeNode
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
    </div>
  );
}
