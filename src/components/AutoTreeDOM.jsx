import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Ripple Button Component
function RippleButton({ children, onClick, className, rippleColor = "rgba(255, 255, 255, 0.7)", ...rest }) {
  const buttonRef = useRef(null);

  const createRipple = (event) => {
    const button = buttonRef.current;
    const circle = document.createElement("span");

    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    const rect = button.getBoundingClientRect();

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - rect.left - radius}px`;
    circle.style.top = `${event.clientY - rect.top - radius}px`;
    circle.style.backgroundColor = rippleColor;
    circle.classList.add("ripple");

    const ripple = button.getElementsByClassName("ripple")[0];
    if (ripple) ripple.remove();

    button.appendChild(circle);
  };

  const handleClick = (e) => {
    createRipple(e);
    if (onClick) onClick(e);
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

// Animation variants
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

function TreeNode({ node, containerRef, forceExpandAll, forceCollapseAll }) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = node.nodes && node.nodes.length > 0;
  const isLeaf = !hasChildren;

  useEffect(() => {
    if (forceExpandAll) setExpanded(true);
  }, [forceExpandAll]);

  useEffect(() => {
    if (forceCollapseAll && hasChildren) setExpanded(false);
  }, [forceCollapseAll]);

  let rippleColor = "rgba(251, 207, 232, 0.5)";
  if (expanded) rippleColor = "rgba(236, 72, 153, 0.4)";
  else if (!isLeaf) rippleColor = "rgba(192, 132, 252, 0.4)";

  return (
    <div className="flex flex-col items-center relative transition-all duration-100 ease-in-out">
      <div className="flex flex-col items-center">
        <RippleButton
          onClick={() => hasChildren && setExpanded((prev) => !prev)}
          rippleColor={rippleColor}
          className={`px-6 py-3 text-center rounded-full backdrop-blur-sm shadow-xl text-base font-semibold transition-all duration-50 ease-in-out transform border
            ${expanded
              ? "bg-gradient-to-br from-pink-500 to-purple-600 text-white scale-[1.04] border-transparent"
              : isLeaf
              ? "bg-white/70 dark:bg-gray-700 dark:text-white border-gray-200 dark:border-gray-600 text-gray-900 hover:bg-rose-50 dark:hover:bg-pink-600 hover:scale-[1.02] hover:shadow"
              : "bg-white/70 dark:bg-gray-700 dark:text-white border-gray-300 dark:border-gray-600 text-gray-900 hover:bg-rose-50 dark:hover:bg-pink-600 hover:scale-[1.04] hover:shadow-md"}`}
        >
          {node.name} {hasChildren && (expanded ? "▼" : "▶")}
        </RippleButton>
      </div>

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

export default function AutoTreeDOM({ raw }) {
  const containerRef = useRef(null);
  const [forceExpandAll, setForceExpandAll] = useState(0);
  const [forceCollapseAll, setForceCollapseAll] = useState(0);


  const triggerExpand = () => setForceExpandAll(Date.now());
  const triggerCollapse = () => setForceCollapseAll(Date.now());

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

        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
      `}</style>

      {/* Controls */}
      <div className="absolute top-2 right-2 z-10 flex gap-2">
        <button
          onClick={triggerExpand}
          className="w-8 h-8 flex items-center justify-center text-lg rounded-full bg-white/60 dark:bg-gray-700 border border-pink-200 dark:border-pink-400 text-pink-600 shadow hover:bg-pink-100 dark:hover:bg-pink-700 backdrop-blur-sm transition"
          title="Expand All"
        >
          ⤢
        </button>
        <button
          onClick={triggerCollapse}
          className="w-8 h-8 flex items-center justify-center text-lg rounded-full bg-white/60 dark:bg-gray-700 border border-purple-200 dark:border-purple-400 text-purple-600 shadow hover:bg-purple-100 dark:hover:bg-purple-700 backdrop-blur-sm transition"
          title="Collapse All"
        >
          ⤡
        </button>
      </div>

      <div ref={containerRef} className="flex justify-center w-full">
        <TreeNode
          node={raw}
          containerRef={containerRef}
          forceExpandAll={forceExpandAll}
          forceCollapseAll={forceCollapseAll}
        />
      </div>
    </div>
  );
}
