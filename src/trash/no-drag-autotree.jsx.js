import React, { useRef, useEffect, useState } from "react";
import Tree from "react-d3-tree";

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
  const [expanded, setExpanded] = useState(new Set([`${index}`])); // Start with root expanded
  const [selected, setSelected] = useState(null);
  const [translate, setTranslate] = useState({ x: 0, y: 50 });
  const containerRef = useRef(null);
  const treeRef = useRef(null);

  // Toggle node expansion
  const toggle = (node) => {
    setSelected(node.id);
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(node.id) ? next.delete(node.id) : next.add(node.id);
      return next;
    });
  };

  const visible = buildVisibleTree(flat, expanded);

  // Initial centering and recenter after expansion/collapse
  useEffect(() => {
    if (containerRef.current) {
      const bounds = containerRef.current.getBoundingClientRect();
      setTranslate({ 
        x: bounds.width / 2, 
        y: 50 
      });
    }
  }, [expanded]);

  // Function to completely disable d3 drag behavior 
  useEffect(() => {
    // Wait for next render cycle to ensure d3 elements have been created
    const timer = setTimeout(() => {
      if (containerRef.current) {
        // First attempt: Find and modify D3's drag behavior
        const svgElement = containerRef.current.querySelector('svg');
        if (svgElement) {
          // Remove all mousedown listeners that could initiate drags
          const oldElement = svgElement.cloneNode(true);
          svgElement.parentNode.replaceChild(oldElement, svgElement);
          
          // Apply pointer-events: none to g elements to prevent interaction
          const gElements = containerRef.current.querySelectorAll('svg g');
          gElements.forEach(g => {
            if (!g.classList.contains('rd3t-node')) {
              g.style.pointerEvents = 'none';
            }
          });
          
          // Add CSS to prevent unwanted interactions
          const style = document.createElement('style');
          style.textContent = `
            .rd3t-link, .rd3t-tree-container path {
              pointer-events: none !important;
            }
            .rd3t-tree-container g:not(.rd3t-node) {
              pointer-events: none !important;
            }
          `;
          document.head.appendChild(style);
          
          // Return cleanup function
          return () => {
            document.head.removeChild(style);
          };
        }
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [expanded]); // Re-run when tree changes

  // Force non-interactive D3
  const d3TreeProps = {
    data: visible,
    orientation: "vertical",
    pathFunc: "step",
    translate: translate,
    nodeSize: { x: 180, y: 100 },
    separation: { siblings: 1.5, nonSiblings: 2 },
    rootNodeClassName: "node__root",
    branchNodeClassName: "node__branch",
    leafNodeClassName: "node__leaf",
    // These settings help prevent dragging
    zoomable: false,
    collapsible: false,
    draggable: false, // Despite doc claims, this doesn't fully work
    styles: { 
      links: { stroke: "#CBD5E1", strokeWidth: 2 }
    },
    renderCustomNodeElement: ({ nodeDatum }) => {
      const isSelected = nodeDatum.id === selected;
      const hasChildren = 
        flat.nodes && 
        (flat.nodes.some(n => n.id.startsWith(nodeDatum.id + '-')));
        
      return (
        <g>
          <foreignObject width={140} height={60} x={-70} y={-30}>
            <div className="flex items-center justify-center w-full h-full">
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Important to prevent any drag
                  toggle(nodeDatum);
                }}
                className={`w-full h-full px-4 py-2 rounded-xl shadow text-lg transition ${
                  isSelected
                    ? "bg-blue-500 text-white"
                    : "bg-white border border-blue-500 text-blue-700 hover:bg-blue-100"
                }`}
              >
                {nodeDatum.name}
                {hasChildren && (
                  <span className="ml-2">
                    {expanded.has(nodeDatum.id) ? "▼" : "►"}
                  </span>
                )}
              </button>
            </div>
          </foreignObject>
        </g>
      );
    }
  };

  return (
    <div 
      ref={containerRef}
      className="w-full h-[500px] mb-16 relative border border-gray-200 rounded-lg overflow-hidden"
      style={{
        touchAction: 'none',
        userSelect: 'none',
      }}
      // Prevent any dragging events
      onMouseDown={e => {
        if (e.target === containerRef.current) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
    >
      {/* Invisible overlay to block direct SVG interaction */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 2,
          pointerEvents: 'none'
        }} 
      />
      
      {/* The actual tree */}
      <div ref={treeRef} style={{ width: '100%', height: '100%' }}>
        <Tree {...d3TreeProps} />
      </div>
    </div>
  );
}