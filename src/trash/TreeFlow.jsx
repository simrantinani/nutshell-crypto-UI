// File: TreeFlow.jsx
import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";
import ReactFlow, {
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
} from "reactflow";
import dagre from "dagre";
import "reactflow/dist/style.css";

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

// Build visible tree with only expanded children
function buildVisibleTree(flat, expanded) {
  return {
    id: flat.id,
    name: flat.name,
    children: expanded.has(flat.id)
      ? flat.nodes.map((n) => buildVisibleTree(n, expanded))
      : [],
  };
}

// Convert visible tree to React Flow nodes and edges
function convertToFlowElements(tree, onToggle, selectedId) {
  const nodes = [];
  const edges = [];

  const walk = (node, parent = null) => {
    nodes.push({
      id: node.id,
      type: "custom",
      data: {
        label: node.name,
        onClick: () => onToggle(node),
        selected: selectedId === node.id,
      },
      position: { x: 0, y: 0 },
    });

    if (parent) {
      edges.push({
        id: `${parent.id}->${node.id}`,
        source: parent.id,
        target: node.id,
      });
    }

    (node.children || []).forEach((child) => walk(child, node));
  };

  walk(tree);
  return { nodes, edges };
}

// Dagre layout helper
const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));
const nodeWidth = 160;
const nodeHeight = 80;

function layoutElements(nodes, edges, direction = "TB") {
  dagreGraph.setGraph({ rankdir: direction });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });
  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  return nodes.map((node) => {
    const { x, y } = dagreGraph.node(node.id);
    node.position = { x: x - nodeWidth / 2, y: y - nodeHeight / 2 };
    node.sourcePosition = "bottom";
    node.targetPosition = "top";
    return node;
  });
}

// Custom node button
const CustomNode = ({ data }) => {
  return (
    <g>
      <foreignObject width={140} height={60} x={-70} y={-30}>
        <div xmlns="http://www.w3.org/1999/xhtml" style={{ width: '100%', height: '100%' }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              data.onClick();
            }}
            className={`w-full h-full px-4 py-2 rounded-xl shadow text-lg transition ${
              data.selected
                ? "bg-blue-500 text-white"
                : "bg-white border border-blue-500 text-blue-700 hover:bg-blue-100"
            }`}
          >
            {data.label}
          </button>
        </div>
      </foreignObject>
    </g>
  );
};

const nodeTypes = { custom: CustomNode };

export default function TreeFlow({ raw, index = "0" }) {
  const flat = useMemo(() => flattenTree(raw, index), [raw, index]);
  const [expanded, setExpanded] = useState(new Set());
  const [selected, setSelected] = useState(null);
  const containerRef = useRef(null);

  const toggle = useCallback(
    (node) => {
      setSelected(node.id);
      setExpanded((prev) => {
        const next = new Set(prev);
        next.has(node.id) ? next.delete(node.id) : next.add(node.id);
        return next;
      });
    },
    [setExpanded]
  );

  const visible = useMemo(() => buildVisibleTree(flat, expanded), [flat, expanded]);
  const { nodes: rawNodes, edges } = useMemo(
    () => convertToFlowElements(visible, toggle, selected),
    [visible, toggle, selected]
  );

  const layoutedNodes = useMemo(() => layoutElements(rawNodes, edges), [rawNodes, edges]);
  const [nodes, , onNodesChange] = useNodesState(layoutedNodes);
  const [flowEdges, , onEdgesChange] = useEdgesState(edges);

  return (
    <ReactFlowProvider>
      <div ref={containerRef} className="w-full h-[500px] mb-16 relative">
        <ReactFlow
          nodes={nodes}
          edges={flowEdges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
          panOnDrag={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
        />
      </div>
    </ReactFlowProvider>
  );
}
