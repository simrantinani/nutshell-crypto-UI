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
          className={`px-6 py-3 mb-2 text-center rounded-full shadow-md text-lg font-semibold transition-all duration-200 ease-in-out z-10
            ${expanded ? "bg-gradient-to-r from-teal-500 to-blue-600 text-white" : "bg-white border-2 border-gray-400 text-gray-700 hover:bg-gray-100 hover:scale-105 hover:shadow-lg"}
          `}
        >
          {node.name} {hasChildren && (expanded ? "▼" : "▶")}
        </button>

        {/* Vertical Line to Children */}
        {hasChildren && expanded && (
          <div className="w-0.5 bg-gradient-to-b from-blue-300 to-blue-500" style={{ height: '1.5rem' }} />
        )}
      </div>

      {/* Children */}
      {expanded && hasChildren && (
        <div className="flex flex-col items-center relative">
          {/* Vertical Line from parent node */}
          <div className="w-0.5 bg-gradient-to-b from-blue-300 to-blue-500" style={{ height: '1.5rem' }} />

          {/* Wrapper to shrink horizontal line to fit children */}
          <div className="inline-flex flex-col items-center relative mt-[-1px]">
            {/* Horizontal line spans only children */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-300 to-blue-500 rounded-full" />

            {/* Child nodes in shrink-wrapped flex row */}
            <div className="inline-flex gap-12 items-start">
              {node.nodes.map((child, i) => (
                <div key={i} className="flex flex-col items-center relative">
                  <div className="w-0.5 bg-gradient-to-b from-blue-300 to-blue-500" style={{ height: "1rem" }} />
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
      className="w-full overflow-x-auto relative flex justify-center py-12 bg-gradient-to-b from-white to-blue-50"
    >
      <TreeNode node={raw} containerRef={containerRef} />
    </div>
  );
}
