// Sidebar.jsx
import React from "react";
import { FolderTree, ChevronLeft, ChevronRight } from "lucide-react";

function Sidebar({ maps, collapsed, toggle }) {
  return (
    <aside
      className={`h-screen sticky top-0 z-40 flex flex-col bg-white/70 dark:bg-gray-900/80 
                  border-r border-gray-200 dark:border-gray-700 backdrop-blur-md shadow-sm
                  transition-all duration-300 ${collapsed ? "w-16" : "w-60"}`}
    >
      {/* Collapse / expand handle */}
      <button
        onClick={toggle}
        className="h-10 w-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/5 transition"
        aria-label="Toggle sidebar"
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>

      {/* Maps list */}
      <nav className="flex-1 overflow-y-auto px-2 space-y-1">
        {maps.map((m) => (
          <button
            key={m.name}
            onClick={() =>
              document
                .getElementById(m.name.replace(/\s+/g, ""))
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
            className={`group w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium
                        text-gray-700 dark:text-gray-300 hover:bg-pink-50 dark:hover:bg-pink-600/20
                        transition`}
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

export default Sidebar;
