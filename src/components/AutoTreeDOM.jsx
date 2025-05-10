import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
      staggerChildren: 0.08,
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
// Tree Node
// ────────────────────────────────────────────────────────────
function TreeNode({ node, containerRef, forceExpandAll, forceCollapseAll, onNodeClick, onLeafClick }) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = Array.isArray(node.nodes) && node.nodes.length > 0;
  const isLeaf = !hasChildren;

  useEffect(() => {
    if (forceExpandAll) setExpanded(true);
  }, [forceExpandAll]);

useEffect(() => {
  if (forceExpandAll && hasChildren) {
    setExpanded(true);
  }
}, [forceExpandAll]); // ← react to changes to forceExpandAll


  useEffect(() => {
    if (forceCollapseAll && hasChildren) setExpanded(false);
  }, [forceCollapseAll, hasChildren]);

  let rippleColor = "rgba(251, 207, 232, 0.5)";
  if (expanded) rippleColor = "rgba(236, 72, 153, 0.4)";
  else if (!isLeaf) rippleColor = "rgba(192, 132, 252, 0.4)";

  const handleNodeClick = () => {
    if (isLeaf) {
      onLeafClick?.(node);
      return;
    }
    setExpanded((prev) => !prev);
    onNodeClick?.();
  };

  return (
    <div className="flex flex-col items-center relative transition-all duration-100 ease-in-out">
      <RippleButton
        onClick={handleNodeClick}
        rippleColor={rippleColor}
        className={`px-6 py-3 rounded-full backdrop-blur-sm shadow-xl text-base font-semibold border transition-transform duration-50 ease-in-out text-center
          ${expanded
            ? "bg-gradient-to-br from-pink-500 to-purple-600 text-white scale-[1.04] border-transparent"
            : isLeaf
            ? "bg-white/70 dark:bg-gray-700 dark:text-white border-gray-200 dark:border-gray-600 text-gray-900 hover:bg-rose-50 dark:hover:bg-pink-600 hover:scale-[1.02] hover:shadow"
            : "bg-white/70 dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 text-gray-900 hover:bg-rose-50 dark:hover:bg-pink-600 hover:scale-[1.04] hover:shadow-md"}`}
      >
        {node.name}
      </RippleButton>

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
              <div className="flex justify-center gap-16 mt-1.5">
                {node.nodes.map((child) => (
                  <motion.div
                    key={child.name}
                    variants={childVariants}
                    transition={{ duration: 0.0015, ease: "easeOut" }}
                    className="flex flex-col items-center"
                  >
                    <div className="w-0.5 h-4 bg-gradient-to-b from-pink-400 to-purple-500" />
                    <TreeNode
                      node={child}
                      containerRef={containerRef}
                      forceExpandAll={forceExpandAll}
                      forceCollapseAll={forceCollapseAll}
                      onNodeClick={onNodeClick}
                      onLeafClick={onLeafClick}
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
// Main Component
// ────────────────────────────────────────────────────────────
export default function AutoTreeDOM({ raw }) {
  const containerRef = useRef(null);
  const [forceExpandAll, setForceExpandAll] = useState(0);
  const [forceCollapseAll, setForceCollapseAll] = useState(0);
  const [controlsVisible, setControlsVisible] = useState(false);
  const [cheatSheetNode, setCheatSheetNode] = useState(null);
  const [isTreeExpanded, setIsTreeExpanded] = useState(false); // NEW

  const triggerExpand = () => {
    setForceExpandAll(Date.now());
    setIsTreeExpanded(true); // mark expanded
    
  };

  const triggerCollapse = () => {
    setForceCollapseAll(Date.now());
    setIsTreeExpanded(false); // mark collapsed
    setControlsVisible(false); // 👈 hide the buttons again

  };

  const showControls = () => setControlsVisible(true);
  const openCheatSheet = (node) => setCheatSheetNode(node);
  const closeCheatSheet = () => setCheatSheetNode(null);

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
    <div className="w-full overflow-x-auto relative flex flex-col items-center py-10 px-4 bg-gradient-to-b from-white via-rose-50 to-fuchsia-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-xl shadow-sm transition-all duration-300">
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

      {!isTreeExpanded && controlsVisible && (
  <div className="absolute top-2 right-2 z-10">
    <button
      onClick={triggerExpand}
      className="w-6 h-6 flex items-center justify-center text-base rounded-full bg-white/60 dark:bg-gray-700 border border-pink-200 dark:border-pink-400 text-pink-600 shadow hover:bg-pink-100 dark:hover:bg-pink-700 backdrop-blur-sm transition"
      title="Expand All"
    >
      ⤢
    </button>
  </div>
)}


      {/* Collapse button at bottom-right, only if expanded */}
      {isTreeExpanded && controlsVisible && (
        <div className="absolute bottom-2 right-2 z-10">
          <button
            onClick={triggerCollapse}
            className="w-6 h-6 flex items-center justify-center text-base rounded-full bg-white/60 dark:bg-gray-700 border border-purple-200 dark:border-purple-400 text-purple-600 shadow hover:bg-purple-100 dark:hover:bg-purple-700 backdrop-blur-sm transition"
            title="Collapse All"
          >
            ⤡
          </button>
        </div>
      )}

      <div ref={containerRef} className="flex justify-center w-full">
        <TreeNode
          node={raw}
          containerRef={containerRef}
          forceExpandAll={forceExpandAll}
          forceCollapseAll={forceCollapseAll}
          onNodeClick={showControls}
          onLeafClick={openCheatSheet}
        />
      </div>
    </div>
  );
}
