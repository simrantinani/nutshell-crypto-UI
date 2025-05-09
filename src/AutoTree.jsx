import React, { useRef, useEffect, useState } from "react";
import Tree from "react-d3-tree";
import * as d3 from "d3";

// Flatten tree and assign ID hierarchy
function flattenTree(node, id = "0") {
  return {
    id,
    name: node.name,
    nodes: (node.nodes || []).map((child, i) =>
      flattenTree(child, `${id}-${i}`)
    ),
  };
}

// Rebuild only the expanded part of the tree
function buildVisibleTree(flat, expanded) {
  return {
    id: flat.id,
    name: flat.name,
    children: expanded.has(flat.id)
      ? flat.nodes.map((n) => buildVisibleTree(n, expanded))
      : [],
  };
}

export default function AutoTree({ raw, index }) {
  const flat = flattenTree(raw, `${index}`);
  const [expanded, setExpanded] = useState(new Set());
  const [selected, setSelected] = useState(null);
  const [translate, setTranslate] = useState({ x: 0, y: 50 });

  const containerRef = useRef(null);
  const treeRef = useRef(null);

  const toggle = (node) => {
    setSelected(node.id);
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(node.id) ? next.delete(node.id) : next.add(node.id);
      return next;
    });
  };

  const visible = buildVisibleTree(flat, expanded);

  // Auto-center tree on render/update
  useEffect(() => {
    const bounds = containerRef.current?.getBoundingClientRect();
    if (bounds) {
      setTranslate({ x: bounds.width / 2, y: 80 });
    }
  }, [expanded]);

  // Disable zoom & drag
  useEffect(() => {
    if (treeRef.current) {
      const svg = d3.select(treeRef.current).select("svg");
      svg.on(".zoom", null);
    }
  }, [visible]);

  return (
    <div ref={containerRef} className="w-full h-[500px] relative">
      <div ref={treeRef} className="w-full h-full">
        <Tree
          data={visible}
          orientation="vertical"
          pathFunc="step"
          collapsible={false}
          zoomable={false}
          panOnDrag={false}
          translate={translate}
          nodeSize={{ x: 180, y: 100 }}
          separation={{ siblings: 1.4, nonSiblings: 2 }}
          renderCustomNodeElement={({ nodeDatum }) => {
            const isSelected = nodeDatum.id === selected;
            return (
              <g pointerEvents="auto">
                <foreignObject width={150} height={60} x={-75} y={-30}>
                  <button
                    onClick={() => toggle(nodeDatum)}
                    className={`w-full h-full px-3 py-2 rounded-xl shadow-md text-base font-medium transition-all duration-150 ease-in-out
                      ${isSelected
                        ? "bg-blue-600 text-white"
                        : "bg-white border border-blue-400 text-blue-700 hover:bg-blue-50 hover:scale-105 hover:shadow-lg"}
                    `}
                  >
                    {nodeDatum.name}
                  </button>
                </foreignObject>
              </g>
            );
          }}
        />
      </div>
    </div>
  );
}
