import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import UiButton from "./UiButton"; // Assuming you have a UiButton component
import { Expand, Minimize2 } from "lucide-react";

// ────────────────────────────────────────────────────────────
// Ripple Button
// ────────────────────────────────────────────────────────────
function RippleButton({ children, onClick, className, rippleColor = "rgba(255, 255, 255, 0.7)", ...rest }) {
  const buttonRef = useRef(null);

  const createRipple = (event) => {
    const button = buttonRef.current;
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    const rect = button.getBoundingClientRect();

    const circle = document.createElement("span");
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - rect.left - radius}px`;
    circle.style.top = `${event.clientY - rect.top - radius}px`;
    circle.style.backgroundColor = rippleColor;
    circle.className = "ripple";

    button.querySelector(".ripple")?.remove();
    button.appendChild(circle);
  };

  const handleClick = (e) => {
    createRipple(e);
    onClick?.(e);
  };

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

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
// Tree Node with global expanded state
// ────────────────────────────────────────────────────────────
function TreeNode({ node, expandedSet, setExpandedSet, openCheatSheet, isRoot = false, parentId = null,  level = 0  }) {
  const nodeStyle = getNodeStyle(level); // Now style based on level!
  const hasChildren = Array.isArray(node.nodes) && node.nodes.length > 0;
  const isLeaf = !hasChildren;
  const expanded = expandedSet.has(node.id);
  // At the top of TreeNode
  const childCount = node.nodes?.length || 0;
  
  let rippleColor = "rgba(251, 207, 232, 0.5)";
  if (expanded) rippleColor = "rgba(236, 72, 153, 0.4)";
  else if (!isLeaf) rippleColor = "rgba(192, 132, 252, 0.4)";

const handleNodeClick = () => {
  if (isLeaf) {
    openCheatSheet(node);
    return;
  }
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
  className="flex mt-1.5 w-full"
  style={{
    gap: nodeStyle.gap,
    flexWrap: nodeStyle.flexWrap,
    justifyContent: nodeStyle.justifyContent || "center",
    minWidth: 0,
    maxWidth: "100%",
  }}
>
  {node.nodes.map((child) => (
    <motion.div
      key={child.id}
      variants={childVariants}
      transition={{ duration: 0.0015, ease: "easeOut" }}
      className="flex flex-col items-center min-w-0"
    >
      <div className="w-0.5 h-4 bg-gradient-to-b from-pink-400 to-purple-500" />
      <TreeNode
        node={{ ...child, _siblings: node.nodes.map(n => n.id) }} // ADD THIS LINE
        expandedSet={expandedSet}
        setExpandedSet={setExpandedSet}
        openCheatSheet={openCheatSheet}
        isRoot={true}
        parentId={node.id}         // <-- pass parent id here!
        level={level + 1}
      />
    </motion.div>
  ))}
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
    gap: "0.9rem",
    fontSize: "0.95rem",
    padding: "0.32rem 0.4rem",
    flexWrap: "wrap",
  };
}

// ────────────────────────────────────────────────────────────
// Main Component
// ────────────────────────────────────────────────────────────
export default function AutoTreeDOM({ raw }) {
  const containerRef = useRef(null);
  const [expandedSet, setExpandedSet] = useState(new Set());
  const [cheatSheetNode, setCheatSheetNode] = useState(null);
  const [recentlyCollapsed, setRecentlyCollapsed] = useState(false);

  useEffect(() => {
    setExpandedSet(new Set());
    setCheatSheetNode(null);
  }, [raw]);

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
      <div className="w-screen px-8 py-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        <button
          onClick={closeCheatSheet}
          className="mb-6 flex items-center gap-2 px-4 py-0 rounded-full bg-gray-200/70 dark:bg-gray-700 text-gray-800 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600 transition backdrop-blur-sm"
        >
          ← Back to Mind Map
        </button>

        <h1 className="mb-4 text-2xl font-bold text-pink-600 dark:text-pink-400">
          {cheatSheetNode.name} Cheat Sheet
        </h1>

        {cheatSheetNode.content ? (
          <div dangerouslySetInnerHTML={{ __html: cheatSheetNode.content }} />
        ) : (
          <div className="space-y-6 leading-relaxed">
            <p>
              Here’s a concise, one-page cheat sheet covering the most important points about <strong>{cheatSheetNode.name}</strong>.
            </p>
            <div>
              <h2 className="font-semibold text-lg mb-2">Key Concepts</h2>
              <ul className="list-disc list-inside space-y-1">
                <li>Concept 1</li>
                <li>Concept 2</li>
                <li>Concept 3</li>
              </ul>
            </div>
            <div>
              <h2 className="font-semibold text-lg mb-2">Tips & Tricks</h2>
              <ul className="list-disc list-inside space-y-1">
                <li>Tip A</li>
                <li>Tip B</li>
                <li>Tip C</li>
              </ul>
            </div>
            <div>
              <h2 className="font-semibold text-lg mb-2">Common Pitfalls</h2>
              <ul className="list-disc list-inside space-y-1">
                <li>Pitfall 1</li>
                <li>Pitfall 2</li>
                <li>Pitfall 3</li>
              </ul>
            </div>
            <p className="text-sm italic text-gray-500 dark:text-gray-400">
              *Replace the placeholder text with actual content by adding a <code>content</code> property to the node data.*
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto relative flex flex-col items-center py-6 px-1 bg-gradient-to-b from-white via-rose-50 to-fuchsia-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-xl shadow-sm transition-all duration-300">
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

      <div ref={containerRef} className="flex justify-center w-full">
        <TreeNode
          node={raw}
          expandedSet={expandedSet}
          setExpandedSet={setExpandedSet}
          openCheatSheet={openCheatSheet}
          isRoot={true}
          level={0} // Root starts at 0
        />
      </div>
    </div>
  );
}