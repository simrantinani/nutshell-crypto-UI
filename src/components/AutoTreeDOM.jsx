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

function getCenteredChildren(children, selectedId) {
  if (!selectedId) return children;
  const idx = children.findIndex(child => child.id === selectedId);
  if (idx === -1) return children;
  const selected = children[idx];
  const rest = children.filter(child => child.id !== selectedId);
  const middle = Math.floor(rest.length / 2);
  return [
    ...rest.slice(0, middle),
    selected,
    ...rest.slice(middle)
  ];
}

// ────────────────────────────────────────────────────────────
// Tree Node with global expanded state
// ────────────────────────────────────────────────────────────
function TreeNode({ node, expandedSet, setExpandedSet, openCheatSheet, isRoot = false, parentId = null,  level = 0, selectedNodeId, setSelectedNodeId }) {
  const nodeStyle = getNodeStyle(level);
  const hasChildren = Array.isArray(node.nodes) && node.nodes.length > 0;
  const isLeaf = !hasChildren;
  const expanded = expandedSet.has(node.id);
  const childCount = node.nodes?.length || 0;
  
  let rippleColor = "rgba(251, 207, 232, 0.5)";
  if (expanded) rippleColor = "rgba(236, 72, 153, 0.4)";
  else if (!isLeaf) rippleColor = "rgba(192, 132, 252, 0.4)";

  const handleNodeClick = () => {
    if (isLeaf) {
      openCheatSheet(node);
      return;
    }
    setSelectedNodeId(node.id)
    setExpandedSet((prev) => {
      const newSet = new Set(prev);

      if (parentId) {
        // At every level, only one sibling expanded at a time.
        const siblings = node._siblings || [];
        siblings.forEach((siblingId) => {
          if (siblingId !== node.id) {
            newSet.delete(siblingId);
          }
        });
      }

      if (newSet.has(node.id)) {
        // If already expanded, collapse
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

  return (
    <div className="flex flex-col items-center relative transition-all duration-100 ease-in-out">
      <RippleButton
        onClick={handleNodeClick}
        rippleColor={rippleColor}
        style={{ fontSize: nodeStyle.fontSize, padding: nodeStyle.padding }}
        className={`
          relative rounded-2xl px-3 py-2 
          font-inter font-medium text-base tracking-tight
          bg-gradient-to-br from-white/85 via-fuchsia-100 to-pink-400
          shadow-[0_8px_36px_0_rgba(236,72,153,0.09)]
          shadow-[0_1.5px_0px_#fff,0_2px_10px_rgba(236,72,153,0.17)]
          border border-white/40
          text-fuchsia-700
          backdrop-blur-[4px]
          transition-all duration-200
          hover:scale-105 hover:shadow-[0_12px_48px_rgba(236,72,153,0.15)]
          active:scale-98
          focus:ring-4 focus:ring-pink-300/40
          after:absolute after:left-2 after:right-2 after:bottom-1 after:h-0.5 after:bg-white/40 after:rounded-full after:blur-[1.5px] after:opacity-60
        `}
      >
        {node.name}
      </RippleButton>

      <div className="absolute inset-0 bg-white/30 dark:bg-fuchsia-900/30 backdrop-blur-[2.5px] rounded-2xl -z-10 pointer-events-none"></div>
      <AnimatePresence initial={false}>
        {expanded && hasChildren && (
          <motion.div
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={containerVariants}
            className="flex flex-col items-center"
          >
            <motion.div className="w-0.5 bg-gradient-to-b from-pink-400 to-purple-500" style={{ height: "1rem" }} />
            <motion.div className="w-full flex flex-col items-center">
              <motion.div className="w-full h-0.5 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full" />
<div
  className={`flex mt-1.5 w-full ${
    node.nodes.every(child => !child.nodes || child.nodes.length === 0)
      ? "flex-row"
      : ""
  }`}
  style={{
    gap: nodeStyle.gap,
    flexWrap: node.nodes.every(child => !child.nodes || child.nodes.length === 0)
      ? "nowrap"
      : nodeStyle.flexWrap,
    justifyContent: nodeStyle.justifyContent || "center",
    minWidth: 0,
    maxWidth: "100%",
  }}
>
                {getCenteredChildren(node.nodes, selectedNodeId).map((child) => {
                  const isSelected = child.id === selectedNodeId;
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
                        selectedNodeId={selectedNodeId}
                        setSelectedNodeId={setSelectedNodeId}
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
      gap: "4rem",
      fontSize: "1.1rem",
      padding: "0.75rem 1.5rem",
      flexWrap: "nowrap",
    };
  }
  if (level === 1) { // Children of root
    return {
      gap: "1rem",
      fontSize: "1rem",
      padding: "0.68rem 1.1rem",
      flexWrap: "nowrap",
    };
  }

  // Further levels
  return {
    gap: "1rem",
    fontSize: "0.95rem",
    padding: "0.12rem 0.2rem",
    flexWrap: "wrap",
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
  const [selectedNodeId, setSelectedNodeId] = useState(null);

  useEffect(() => {
    setExpandedSet(new Set());
    setCheatSheetNode(null);
  }, [raw]);

  // Auto-scale logic
  useEffect(() => {
    function fitTree() {
      if (!containerRef.current || !treeRef.current) return;
      const containerWidth = containerRef.current.offsetWidth;
      const treeWidth = treeRef.current.scrollWidth;
      // Only scale down, never scale up
      const newScale = treeWidth > containerWidth ? containerWidth / treeWidth : 1;
      setScale(newScale);
    }
    fitTree();
    window.addEventListener("resize", fitTree);
    return () => window.removeEventListener("resize", fitTree);
  }, [raw, expandedSet, selectedNodeId]);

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
      className="w-full overflow-hidden relative flex flex-col items-center py-6 px-1 ..."
    >
      <style>{`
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

      <div className="flex justify-center w-full">
        <div
          ref={treeRef}
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top center",
            transition: "transform 0.3s",
            width: "fit-content",
          }}
        >
          <TreeNode
            node={raw}
            expandedSet={expandedSet}
            setExpandedSet={setExpandedSet}
            openCheatSheet={openCheatSheet}
            isRoot={true}
            level={0}
            selectedNodeId={selectedNodeId}
            setSelectedNodeId={setSelectedNodeId}
          />
        </div>
      </div>
    </div>
  );
}