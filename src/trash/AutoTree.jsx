import React, { useState } from "react";

// Recursive TreeNode component
function TreeNode({ node, level = 0 }) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = node.nodes && node.nodes.length > 0;

  return (
    <div className="flex flex-col items-start">
      <div className="relative">
        {/* Connector line from parent */}
        {level > 0 && (
          <div
            className="absolute -left-4 top-1/2 w-4 h-0.5 bg-blue-300"
            style={{ transform: "translateY(-50%)" }}
          />
        )}

        <button
          onClick={() => hasChildren && setExpanded((e) => !e)}
          className={`px-4 py-2 text-left rounded-xl shadow text-base font-medium transition-all duration-150 ease-in-out
            ${expanded ? "bg-blue-600 text-white" : "bg-white border border-blue-400 text-blue-700 hover:bg-blue-50 hover:scale-105"}
          `}
        >
          {node.name} {hasChildren && (expanded ? "▼" : "▶")}
        </button>
      </div>

      {/* Horizontal child list */}
      {expanded && hasChildren && (
        <div className="flex mt-6 ml-6 gap-8 relative">
          {/* Vertical line from parent to children row */}
          <div className="absolute left-2 top-[-1.5rem] bottom-0 w-0.5 bg-blue-300" />

          {node.nodes.map((child, i) => (
            <TreeNode key={i} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function AutoTreeDOM({ raw }) {
  return (
    <div className="w-full overflow-x-auto py-4">
      <TreeNode node={raw} />
    </div>
  );
}
