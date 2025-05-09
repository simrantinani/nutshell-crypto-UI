import React, { useRef, useState } from "react";

function TreeNode({ node, containerRef }) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = node.nodes && node.nodes.length > 0;

  return (
    <div className="flex flex-col items-center relative">
      {/* Node + Line to Children */}
      <div className="flex flex-col items-center relative">
        <button
          onClick={() => hasChildren && setExpanded((prev) => !prev)}
          className={`px-4 py-2 mb-0 text-center rounded-xl shadow text-base font-medium transition-all duration-150 ease-in-out z-10
            ${expanded ? "bg-blue-600 text-white" : "bg-white border border-blue-400 text-blue-700 hover:bg-blue-50 hover:scale-105"}
          `}
        >
          {node.name} {hasChildren && (expanded ? "▼" : "▶")}
        </button>

        {/* Vertical Line to Children */}
        {hasChildren && expanded && (
          <div className="w-0.5 bg-blue-300" style={{ height: '1.25rem' }} />
        )}
      </div>

      {/* Children */}
      {expanded && hasChildren && (
        <div className="flex flex-col items-center relative">
          {/* Vertical Line from parent node */}
          <div className="w-0.5 bg-blue-300" style={{ height: '1.25rem' }} />

          {/* Wrapper to shrink horizontal line to fit children */}
          <div className="inline-flex flex-col items-center relative mt-[-1px]">
            {/* Horizontal line spans only children */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-blue-300" />

            {/* Child nodes in shrink-wrapped flex row */}
            <div className="inline-flex gap-12 items-start">
              {node.nodes.map((child, i) => (
                <div key={i} className="flex flex-col items-center relative">
                  <div className="w-0.5 bg-blue-300" style={{ height: "1rem" }} />
                  <TreeNode node={child} containerRef={containerRef} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AutoTreeDOM({ raw }) {
  const containerRef = useRef(null);

  return (
    <div
      ref={containerRef}
className="w-full overflow-x-auto relative flex justify-center py-10"
    >
      <TreeNode node={raw} containerRef={containerRef} />
    </div>
  );
}
