import React, { useState } from "react";

function findNodeAndParent(node, id, parent = null) {
  if (node.id === id) return { node, parent };
  if (node.nodes) {
    for (let child of node.nodes) {
      let found = findNodeAndParent(child, id, node);
      if (found) return found;
    }
  }
  return null;
}

export default function CenteredMindMap({ raw }) {
  const [activeId, setActiveId] = useState(raw.id);

  const { node: activeNode, parent } = findNodeAndParent(raw, activeId) || { node: raw, parent: null };

  return (
    <div className="relative w-full h-[60vh] flex items-center justify-center bg-gradient-to-b from-white via-rose-50 to-fuchsia-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 rounded-xl overflow-hidden">
      {/* Parent (above) */}
      {parent && (
        <button
          className="absolute top-10 left-1/2 -translate-x-1/2 px-4 py-2 bg-purple-100 dark:bg-purple-800 rounded-xl shadow font-semibold text-fuchsia-700 dark:text-fuchsia-100 hover:bg-purple-200 dark:hover:bg-purple-700 transition"
          onClick={() => setActiveId(parent.id)}
        >
          ↑ {parent.name}
        </button>
      )}
      {/* Center Node */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <button
          className="px-8 py-4 bg-pink-200 dark:bg-pink-900 rounded-2xl shadow-lg font-bold text-lg text-fuchsia-800 dark:text-fuchsia-100 border-2 border-pink-300 dark:border-pink-600"
          style={{ zIndex: 2 }}
        >
          {activeNode.name}
        </button>
      </div>
      {/* Children (below, horizontally spread) */}
      {activeNode.nodes && (
        <div className="absolute left-1/2 -translate-x-1/2 flex gap-8" style={{ bottom: 80 }}>
          {activeNode.nodes.map((child) => (
            <button
              key={child.id}
              className="px-5 py-3 bg-pink-50 dark:bg-pink-800 rounded-xl shadow text-fuchsia-700 dark:text-fuchsia-100 border border-pink-200 dark:border-pink-700 hover:bg-pink-100 dark:hover:bg-pink-700 transition"
              onClick={() => setActiveId(child.id)}
            >
              {child.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
