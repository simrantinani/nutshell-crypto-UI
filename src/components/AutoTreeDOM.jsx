import React, { useState } from "react";

// Recursive TreeNode component for mind map layout
function TreeNode({ node }) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = node.nodes && node.nodes.length > 0;

  return (
    <div className="flex flex-col items-center relative">
      {/* Node Button */}
      <div className="relative flex flex-col items-center">
        <button
          onClick={() => hasChildren && setExpanded((prev) => !prev)}
          className={`px-4 py-2 mb-4 text-center rounded-xl shadow text-base font-medium transition-all duration-150 ease-in-out z-10
            ${expanded ? "bg-blue-600 text-white" : "bg-white border border-blue-400 text-blue-700 hover:bg-blue-50 hover:scale-105"}
          `}
        >
          {node.name} {hasChildren && (expanded ? "▼" : "▶")}
        </button>

        {/* Vertical line to children */}
        {hasChildren && expanded && (
          <div className="absolute top-full h-6 w-0.5 bg-blue-300"></div>
        )}
      </div>

      {/* Children horizontally aligned if expanded */}
      {expanded && hasChildren && (
        <div className="flex gap-12 mt-6 relative">
          {/* Horizontal connector line across children */}
          <div className="absolute top-[-1.25rem] left-0 right-0 h-0.5 bg-blue-300" />

          {node.nodes.map((child, i) => (
            <div key={i} className="flex flex-col items-center relative">
              {/* Line from horizontal to each child */}
              <div className="absolute top-[-1.25rem] h-6 w-0.5 bg-blue-300"></div>
              <TreeNode node={child} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AutoTreeDOM({ raw }) {
  return (
<div className="w-full overflow-x-auto flex justify-center">
      <TreeNode node={raw} />
    </div>
  );
}
