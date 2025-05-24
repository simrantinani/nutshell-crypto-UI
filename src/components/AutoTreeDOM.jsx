import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import UiButton from "./UiButton";
import { Minimize2 } from "lucide-react";
import RippleButton from "./RippleButton";
import CheatSheet from "./CheatSheet";

const securityStatusMap = {
  sha1: "red",
  rc4: "red",
  "3des": "yellow",
  blowfish: "yellow",
  pbkdf2: "yellow",
  dual_ec_drbg: "red",
  des: "red",
  // Good
  sha256: "green",
  chacha20: "green",
  aes: "green",
  hkdf: "green",
  ed25519: "green",
  x25519: "green",
  // Add more as needed...
};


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
function getSecurityColor(nodeId) {
  const status = securityStatusMap[nodeId.toLowerCase()];
  switch (status) {
    case "green":
      return "bg-green-500 text-white border-green-600 shadow-md";
    case "yellow":
      return "bg-yellow-400 text-black border-yellow-600 shadow-md";
    case "red":
      return "bg-red-500 text-white border-red-600 shadow-md";
    default:
return "bg-gray-50 text-node-text border border-gray-300 shadow-sm";
  }
}


function getSecurityTooltip(id) {
  const status = securityStatusMap[id.toLowerCase()]; // normalize casing
  if (status === "green") return "Secure and recommended.";
  if (status === "yellow") return "Deprecated or limited-use.";
  if (status === "red") return "Broken or insecure — do not use.";
  return "";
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
useEffect(() => {
  if (!isActive || !nodeRef.current || !containerRef.current) return;

  const node = nodeRef.current;
  const container = containerRef.current;

  setTimeout(() => {
    const nodeRect = node.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const nodeCenter = nodeRect.left + nodeRect.width / 2;
    const containerCenter = containerRect.left + containerRect.width / 2;

    const scrollLeft = container.scrollLeft + (nodeCenter - containerCenter);

    container.scrollTo({
      left: scrollLeft,
      behavior: "smooth",
    });
  }, 20); // Adjust as needed
}, [isActive]);



  // You can use a theme color for ripple if you want, but keeping your logic here.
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

  return (
    <div className="flex flex-col items-center relative transition-all duration-100 ease-in-out min-w-0">
      <div ref={nodeRef}>
        {isRoot ? (
          <div className="
            rounded-3xl p-2 
            bg-node-gradient
            shadow-soft ring-1 ring-node-ring border border-node-border
            transition-all
          ">
            <RippleButton
              onClick={handleNodeClick}
              rippleColor="rgba(124, 58, 237, 0.15)"
              className={`
                rounded-theme px-4 py-2.5
                text-base font-semibold text-node-text
                 bg-node-bg text-node-text
    border border-node-border
    hover:bg-node-hover hover:border-node-border
    focus:outline-none focus:ring-2 focus:node-ring
              `}
            >
             <span title={node.description || ""}>
  {node.name}
</span>

            </RippleButton>
          </div>
        ) : (
          <RippleButton
            onClick={handleNodeClick}
            rippleColor="rgba(124, 58, 237, 0.12)"
className={`rounded-theme px-4 py-2.5
  text-base font-medium
  border shadow-soft
  active:scale-[0.97] focus:outline-none focus:ring-2 focus:ring-node-ring/40
  ${isActive
    ? "bg-primary text-white border-primary ring-2 ring-primary-dark/40 shadow-md"
    : isLeaf
      ? getSecurityColor(node.id)
      : "bg-node-bg text-node-text border-node-border"
  }
  hover:bg-node-hover hover:text-primary hover:border-primary
`}

          >
    <span title={node.description || getSecurityTooltip(node.id)}>
  {node.name}
</span>

          </RippleButton>
        )}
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
            <motion.div className="w-0.5 bg-node-connection" style={{ height: "1.8rem" }} />
            <motion.div className="w-full flex flex-col items-center  min-w-0">
              <motion.div className="w-full h-0.5 bg-child-connection rounded-full" />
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
export default function AutoTreeDOM({ raw, openCheatSheet}) {
  const containerRef = useRef(null);
  const treeRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [expandedSet, setExpandedSet] = useState(new Set());
  const [recentlyCollapsed, setRecentlyCollapsed] = useState(false);
  // Per-level selected nodes
  const [selectedNodes, setSelectedNodes] = useState({});

  useEffect(() => {
    setExpandedSet(new Set());
    setSelectedNodes({});
  }, [raw]);

  // Auto-scale logic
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

useEffect(() => {
  if (!containerRef.current || !treeRef.current) return;

  const container = containerRef.current;
  const tree = treeRef.current;

  const treeRect = tree.getBoundingClientRect();
  const containerRect = container.getBoundingClientRect();

  // Correct for scaling
  const scaledWidth = tree.offsetWidth * scale;

  // Compute center point
  const scrollLeftTarget =
    tree.offsetLeft + scaledWidth / 2 - container.offsetWidth / 2;

  // Animate scroll (optional)
  container.scrollTo({
    left: Math.max(0, scrollLeftTarget),
    behavior: "smooth", // or "auto"
  });

}, []);


  const triggerExpand = () => {
    setExpandedSet(new Set(getAllIds(raw)));
  };

  const triggerCollapse = () => {
    setExpandedSet(new Set());
    setRecentlyCollapsed(true);
    setTimeout(() => setRecentlyCollapsed(false), 150);
  };

  const allIds = getAllIds(raw);
  const expandedIds = Array.from(expandedSet);
  const isAnyExpanded = expandedIds.length > 0;

  return (
    <div
      ref={containerRef}
      className="w-full overflow-x-auto min-wmax-content relative flex flex-col py-6 px-0.5"
      style={{  minWidth: "900px" }} 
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
            className="w-3 h-3 flex items-center absolute bottom-2 right-0 z-0 !p-0"
            title="Collapse All"
          >
            <Minimize2 className="w-3 h-3" />
          </UiButton>
        </div>
      )}

      <div 
        ref={treeRef}
        className="min-w-fit mx-auto"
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
