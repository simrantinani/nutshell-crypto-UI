import React, { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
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
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500 text-gray-900 dark:text-gray-100">
      
      {/* Top Bar */}
      <header className="sticky top-0 z-50 w-full bg-white/60 dark:bg-gray-800/70 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight">Multiple Mind Maps</h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition shadow-md"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <Sun className="h-5 w-5 text-yellow-400" />
            ) : (
              <Moon className="h-5 w-5 text-gray-800" />
            )}
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        {[mindMapOne, mindMapTwo].map((map) => (
          <section
            key={map.name}
            className="rounded-2xl border border-white/30 dark:border-gray-600 shadow-xl p-4 sm:p-8 bg-white/60 dark:bg-gray-800/70 backdrop-blur-sm transition"
          >
            <AutoTreeDOM raw={map} />
          </section>
        ))}
      </main>
    </div>
  );
}

export default App;
