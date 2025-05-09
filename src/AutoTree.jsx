import React, { useRef, useEffect, useState } from "react";
import Tree from "react-d3-tree";
import * as d3 from "d3"; // You'll need this installed

// Utility: flatten node and assign IDs
function flattenTree(node, id = "0") {
  return {
    id,
    name: node.name,
    nodes: (node.nodes || []).map((child, i) =>
      flattenTree(child, `${id}-${i}`)
    ),
  };
}

// Utility: build visible tree with only expanded children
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

  useEffect(() => {
    const bounds = containerRef.current?.getBoundingClientRect();
    if (bounds) {
      setTranslate({ x: bounds.width / 2, y: 50 });
    }
  }, [expanded]);

  // 💥 This disables the internal D3 zoom & drag
  useEffect(() => {
    if (treeRef.current) {
      const svg = d3.select(treeRef.current).select("svg");
      svg.on(".zoom", null); // remove D3 zoom handler
    }
  }, [visible]);

  return (
    <div ref={containerRef} className="w-full h-[500px] mb-16 relative">
      <div ref={treeRef} style={{ width: "100%", height: "100%" }}>
        <Tree
          data={visible}
          orientation="vertical"
          pathFunc="step"
          collapsible={false}
          zoomable={false}
          panOnDrag={false}
          translate={translate}
          nodeSize={{ x: 200, y: 100 }}
          separation={{ siblings: 1.5, nonSiblings: 2 }}
          renderCustomNodeElement={({ nodeDatum }) => {
            const isSelected = nodeDatum.id === selected;
            return (
              <g pointerEvents="auto">
                <foreignObject width={140} height={60} x={-70} y={-30}>
                  <button
                    onClick={() => toggle(nodeDatum)}
                    className={`w-full h-full px-4 py-2 rounded-xl shadow text-lg transition ${
                      isSelected
                        ? "bg-blue-500 text-white"
                        : "bg-white border border-blue-500 text-blue-700 hover:bg-blue-100"
                    }`}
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
