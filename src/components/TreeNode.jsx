// src/components/TreeNode.jsx
import { useState } from "react";

export default function TreeNode({ label, value }) {
  const [open, setOpen] = useState(false);
  const isObject = value && typeof value === "object" && !Array.isArray(value);

  return (
    <div className="pl-4 border-l border-gray-300 my-1">
      <button
        onClick={() => setOpen(!open)}
        className="text-left w-full font-medium text-blue-700 hover:underline"
      >
        {label}{isObject ? " ▸" : `: ${value}`}
      </button>

      {open && isObject && (
        <div className="pl-4 mt-1 space-y-1 text-sm text-gray-700">
          {Object.entries(value).map(([subLabel, subValue], i) => (
            <TreeNode key={i} label={subLabel} value={subValue} />
          ))}
        </div>
      )}
    </div>
  );
}
