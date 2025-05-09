import React from "react";
import AutoTree from "./AutoTree";

// Forest of separate trees
const rawForest = [
  {
    name: "Level 1 - A",
    nodes: [
      {
        name: "Level 2 - A1",
        nodes: [
          {
            name: "Level 3 - A1a",
            nodes: [
              { name: "Level 4 - A1a.1" },
              { name: "Level 4 - A1a.2" },
              {
                name: "Level 4 - A1a.3",
                nodes: [
                  { name: "Level 5 - A1a.3a" },
                  { name: "Level 5 - A1a.3b" },
                ],
              },
            ],
          },
          { name: "Level 3 - A1b" },
        ],
      },
      {
        name: "Level 2 - A2",
        nodes: [{ name: "Level 3 - A2a" }],
      },
    ],
  },
  {
    name: "Level 1 - B",
    nodes: [
      {
        name: "Level 2 - B1",
        nodes: [
          { name: "Level 3 - B1a" },
          {
            name: "Level 3 - B1b",
            nodes: [
              { name: "Level 4 - B1b.1" },
              { name: "Level 4 - B1b.2" },
              {
                name: "Level 4 - B1b.3",
                nodes: [{ name: "Level 5 - B1b.3a" }],
              },
            ],
          },
        ],
      },
      { name: "Level 2 - B2" },
    ],
  },
  {
    name: "Level 1 - C",
    nodes: [
      {
        name: "Level 2 - C1",
        nodes: [
          {
            name: "Level 3 - C1a",
            nodes: [
              { name: "Level 4 - C1a.1" },
              { name: "Level 4 - C1a.2" },
            ],
          },
        ],
      },
    ],
  },
];

export default function App() {
  return (
    <div className="w-full min-h-screen bg-gray-50 p-10">
      {rawForest.map((root, i) => (
        <AutoTree key={i} raw={root} index={i} />
      ))}
    </div>
  );
}
