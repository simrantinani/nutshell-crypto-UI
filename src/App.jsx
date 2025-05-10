import React, { useState, useEffect } from "react";
import { Sun, Moon, FolderTree, ChevronLeft, ChevronRight } from "lucide-react";
import AutoTreeDOM from "./components/AutoTreeDOM";

// Sidebar component
function Sidebar({ maps, collapsed, toggle }) {
  return (
    <aside
      className={`h-screen sticky top-0 z-40 flex flex-col bg-white/70 dark:bg-gray-900/80 
                  border-r border-gray-200 dark:border-gray-700 backdrop-blur-md shadow-sm
                  transition-all duration-300 ${collapsed ? "w-16" : "w-60"}`}
    >
      <button
        onClick={toggle}
        className="h-10 w-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/5 transition"
        aria-label="Toggle sidebar"
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>

      <nav className="flex-1 overflow-y-auto px-2 space-y-2">
        {maps.map((m) => (
          <button
            key={m.name}
            onClick={() =>
              document.getElementById(m.name.replace(/\s+/g, "")).scrollIntoView({ behavior: "smooth" })
            }
            className="group w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium
                      text-gray-700 dark:text-gray-300 hover:bg-pink-50 dark:hover:bg-pink-600/20
                      transition"
          >
            <FolderTree
              size={18}
              className="text-pink-500 shrink-0 group-hover:scale-110 transition"
            />
            {!collapsed && m.name}
          </button>
        ))}
      </nav>
    </aside>
  );
}

// Tree 1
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
        { name: "B2", nodes: [] },
      ],
    },
  ],
};

// Tree 2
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
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const maps = [mindMapOne, mindMapTwo];

  return (
    <div className="flex min-h-screen font-sans bg-gradient-to-br from-rose-50 via-white to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500 text-gray-900 dark:text-gray-100">
      
      {/* Sidebar */}
      <Sidebar maps={maps} collapsed={sidebarCollapsed} toggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-50 w-full bg-white/60 dark:bg-gray-800/70 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
            <h1 className="text-4xl font-heading font-semibold tracking-tight">Multiple Mind Maps</h1>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition shadow-md"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-gray-800" />}
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="py-14 sm:py-1 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-14 sm:space-y-0">
          {maps.map((map) => (
   <section key={map.name} id={map.name.replace(/\s+/g, "")} className="">
  <AutoTreeDOM raw={map} />
</section>

          ))}
        </main>
      </div>
    </div>
  );
}

export default App;
