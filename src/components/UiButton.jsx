// src/components/UiButton.js
import React from "react";

export default function UiButton({ children, className = "", ...props }) {
  return (
    <button
      className={`
        px-4 py-2 rounded-full
        font-semibold shadow-lg
        bg-gradient-to-br from-white/80 to-fuchsia-50 dark:from-gray-900 dark:to-fuchsia-900
        border border-pink-100 dark:border-fuchsia-800
        text-pink-700 dark:text-pink-200
        hover:from-pink-50 hover:to-fuchsia-200 dark:hover:from-fuchsia-800 dark:hover:to-pink-900
        hover:scale-105
        active:scale-98
        focus:outline-none focus:ring-2 focus:ring-pink-400/70
        transition-all duration-200 ease-in-out
        backdrop-blur
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
