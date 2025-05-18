import React from "react";

export default function CheatSheet({ node, onBack }) {
  return (
    <div className="w-screen px-8 py-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 px-4 py-0 rounded-full bg-gray-200/70 dark:bg-gray-700 text-gray-800 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600 transition backdrop-blur-sm"
      >
        ← Back to Mind Map
      </button>

      <h1 className="mb-4 text-2xl font-bold text-pink-600 dark:text-pink-400">
        {node.name} Cheat Sheet
      </h1>

      {node.content ? (
        <div dangerouslySetInnerHTML={{ __html: node.content }} />
      ) : (
        <div className="space-y-6 leading-relaxed">
          <p>
            Here’s a concise, one-page cheat sheet covering the most important points about <strong>{node.name}</strong>.
          </p>
          <div>
            <h2 className="font-semibold text-lg mb-2">Key Concepts</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Concept 1</li>
              <li>Concept 2</li>
              <li>Concept 3</li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-lg mb-2">Tips & Tricks</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Tip A</li>
              <li>Tip B</li>
              <li>Tip C</li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-lg mb-2">Common Pitfalls</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Pitfall 1</li>
              <li>Pitfall 2</li>
              <li>Pitfall 3</li>
            </ul>
          </div>
          <p className="text-sm italic text-gray-500 dark:text-gray-400">
            *Replace the placeholder text with actual content by adding a <code>content</code> property to the node data.*
          </p>
        </div>
      )}
    </div>
  );
}