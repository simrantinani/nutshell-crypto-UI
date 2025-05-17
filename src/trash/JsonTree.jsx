import React from "react";

export default function JsonTree({
  data,
  levelIndex,
  path,
  selectLevel,
  showSelf = true,
}) {
  const children = data.nodes || [];
  const selectedIndex = path[levelIndex];

  return (
    <div className="flex flex-col items-center text-sm font-mono">
      {/* ────── Current node (optional) ────── */}
      {showSelf && (
        <>
          <button
            onClick={() => selectLevel(levelIndex, undefined)}
            className={`px-6 py-2 rounded-xl shadow text-lg transition ${
              selectedIndex === undefined
                ? "bg-blue-500 text-white"
                : "bg-white border border-blue-500 text-blue-700 hover:bg-blue-100"
            }`}
          >
            {data.name}
          </button>

          {/* Vertical line downward to children row */}
          {children.length > 0 && (
            <div className="w-px h-6 bg-gray-300"></div>
          )}
        </>
      )}

      {/* ────── Children row ────── */}
{children.length > 0 && (
  <div className="flex flex-col items-center pt-6 relative">
    {/* Horizontal line across the children */}
    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[calc(100%-2rem)] h-px bg-gray-300" />

    <div className="flex justify-center space-x-12">
      {children.map((child, index) => {
        const isSelected = selectedIndex === index;
        return (
          <div key={index} className="flex flex-col items-center space-y-4 relative">
            {/* Vertical connector line from horizontal to button */}
            <div className="absolute -top-6 h-6 w-px bg-gray-300" />

            <button
              onClick={() => selectLevel(levelIndex, index)}
              className={`px-6 py-2 rounded-xl shadow text-lg transition ${
                isSelected
                  ? "bg-blue-500 text-white"
                  : "bg-white border border-blue-500 text-blue-700 hover:bg-blue-100"
              }`}
            >
              {child.name}
            </button>

            {/* Recursive rendering of grandchildren */}
            {isSelected && child.nodes?.length > 0 && (
              <JsonTree
                data={child}
                levelIndex={levelIndex + 1}
                path={path}
                selectLevel={selectLevel}
                showSelf={false}
              />
            )}
          </div>
        );
      })}
    </div>
  </div>
)}

    </div>
  );
}
