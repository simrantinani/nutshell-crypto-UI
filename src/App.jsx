import React from "react";
import AutoTreeDOM from "./components/AutoTreeDOM";

// Tree 1: More branches and depth
const mindMapOne = {
  name: "Mind Map One",
  nodes: [
    {
      name: "Alpha",
      nodes: [
        {
          name: "A1",
          nodes: [
            { name: "A1.1", nodes: [] },
            { name: "A1.2", nodes: [] },
          ],
        },
        {
          name: "A2",
          nodes: [
            {
              name: "A2.1",
              nodes: [
                { name: "A2.1.1", nodes: [] },
                { name: "A2.1.2", nodes: [] },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "Beta",
      nodes: [
        {
          name: "B1",
          nodes: [
            { name: "B1.1", nodes: [] },
            { name: "B1.2", nodes: [] },
          ],
        },
        {
          name: "B2",
          nodes: [],
        },
      ],
    },
  ],
};

// Tree 2: More width and branching
const mindMapTwo = {
  name: "Mind Map Two",
  nodes: [
    {
      name: "Gamma",
      nodes: [
        {
          name: "G1",
          nodes: [
            {
              name: "G1.1",
              nodes: [
                { name: "G1.1.1", nodes: [] },
                { name: "G1.1.2", nodes: [] },
              ],
            },
            { name: "G1.2", nodes: [] },
          ],
        },
        { name: "G2", nodes: [] },
        { name: "G3", nodes: [] },
      ],
    },
    {
      name: "Delta",
      nodes: [
        {
          name: "D1",
          nodes: [
            {
              name: "D1.1",
              nodes: [
                {
                  name: "D1.1.1",
                  nodes: [{ name: "D1.1.1.1", nodes: [] }],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "Epsilon",
      nodes: [
        { name: "E1", nodes: [] },
        { name: "E2", nodes: [] },
      ],
    },
  ],
};

function App() {
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <h1 className="text-2xl font-bold text-center mb-10">Multiple Mind Maps</h1>

      {/* Mind Map 1 */}
      <div style={{ marginBottom: "10px" }}>
        <AutoTreeDOM raw={mindMapOne} />
      </div>

      {/* Mind Map 2 */}
      <div style={{ marginTop: "10px" }}>
        <AutoTreeDOM raw={mindMapTwo} />
      </div>
    </div>
  );
}

export default App;
