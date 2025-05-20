import React, { useState, useEffect } from "react";
import { Sun, Moon, FolderTree, ChevronLeft, ChevronRight } from "lucide-react";
import AutoTreeDOM from "./components/AutoTreeDOM";
import CheatSheet from "./components/CheatSheet";
import { primitives, asymmetric, KeyExchange, signatures, SymmetricAlgorithms, BlockCiphers, modes,StreamCiphers, AEAD, PaddingSchemes, Protocols, Libraries} from "./mindMaps";

// Sidebar component
function Sidebar({ maps, collapsed, toggle }) {
  return (
    <aside
      className={`h-screen sticky top-0 z-40 flex flex-col bg-surface/80 
                  dark:bg-gray-900/80 border-r border border-muted 
                  dark:border-gray-700 backdrop-blur-md shadow-soft
                  transition-all duration-300 ${collapsed ? "w-16" : "w-60"}`}
    >
      <button
        onClick={toggle}
        className="h-10 w-full flex items-center justify-center hover:bg-primary/10 dark:hover:bg-primary-dark/20 transition"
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
                      text-node-text dark:text-white hover:bg-primary/10 dark:hover:bg-primary-dark/20
                      transition"
          >
            <FolderTree
              size={18}
              className="text-primary shrink-0 group-hover:scale-110 transition"
            />
            {!collapsed && m.name}
          </button>
        ))}
      </nav>
    </aside>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [cheatSheetNode, setCheatSheetNode] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const maps = [primitives, asymmetric, KeyExchange, signatures, SymmetricAlgorithms, BlockCiphers, modes,StreamCiphers, AEAD,PaddingSchemes, Protocols, Libraries];

  return (
    <div className="flex min-h-screen font-sans bg-surface text-node-text dark:bg-gray-900 dark:text-white">
      {/* Sidebar */}
      <Sidebar maps={maps} collapsed={sidebarCollapsed} toggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-50 w-full bg-surface/90 dark:bg-gray-800/80 backdrop-blur-sm border-b border border-muted dark:border-gray-700 shadow-soft">
          <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
            <h1 className="text-4xl font-heading font-semibold tracking-tight">Multiple Mind Maps</h1>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-muted dark:bg-gray-700 hover:bg-primary/20 dark:hover:bg-primary-dark/20 transition shadow-md"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-primary" />}
            </button>
          </div>
        </header>

  {cheatSheetNode && (
  <CheatSheet node={cheatSheetNode} onBack={() => setCheatSheetNode(null)} />
)}

{!cheatSheetNode && (
  <main className="py-14 sm:py-5 px-10 sm:px-1 lg:px-6 max-w-7xl mx-auto space-y-25 sm:space-y-10">
    {/* Intro Section */}
    <section className="mb-8 text-lg font-semibold text-primary">
      Welcome! Here are your mind maps:
    </section>

    {/* Custom Section 1 */}
    <section id="primitives" className="mb-12">
      <h2 className="text-2xl font-bold mb-4">Symmetric Primitives</h2>
        <p className="mb-4 text-base text-gray-700 dark:text-gray-300">
    Symmetric primitives use the same key for encryption and decryption. Examples include block ciphers and stream ciphers.
  </p>
      <AutoTreeDOM
        raw={primitives}
        openCheatSheet={setCheatSheetNode}
        cheatSheetNode={cheatSheetNode}
      />
    </section>

    <hr className="my-8 border-t border-red-300" />
    <div className="my-4 text-center text-gray-500">— Asymmetric Section —</div>

    {/* Custom Section 2 */}
    <section id="asymmetric" className="mb-12">
      <h2 className="text-2xl font-bold mb-4">Asymmetric Encryption / KEM</h2>
      <AutoTreeDOM
        raw={asymmetric}
        openCheatSheet={setCheatSheetNode}
        cheatSheetNode={cheatSheetNode}
      />
            <AutoTreeDOM
        raw={signatures}
        openCheatSheet={setCheatSheetNode}
        cheatSheetNode={cheatSheetNode}
      />
    </section>

    {/* Add more custom sections as needed */}
  </main>
)}
      </div>
    </div>
  );
}

export default App;
