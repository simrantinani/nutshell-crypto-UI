import { useState } from "react";

const dummyTree = {
  label: "Level 1",
  children: [
    {
      label: "Level 2 - A",
      children: [
        { label: "Level 3 - A1" },
        { label: "Level 3 - A2" },
      ],
    },
    {
      label: "Level 2 - B",
      children: [
        { label: "Level 3 - B1" },
        { label: "Level 3 - B2" },
      ],
    },
  ],
};

export default function App() {
  const [path, setPath] = useState([]);

  const selectLevel = (levelIndex, childIndex) => {
    // Safely build new path and truncate anything deeper
    const updatedPath = [...path];
    updatedPath[levelIndex] = childIndex;
    setPath(updatedPath.slice(0, levelIndex + 1));
  };

  const level2 = dummyTree.children;
  const selectedLevel2Index = path[0];
  const selectedLevel3 = level2?.[selectedLevel2Index]?.children;

  return (
<div className="min-h-screen w-full bg-gray-50 flex items-center justify-center">
<div className="flex flex-col items-center space-y-16">
        {/* Level 1 */}
        <div className="flex flex-col items-center space-y-4">
          <button
            onClick={() => setPath([])}
            className="px-6 py-2 bg-blue-600 text-white rounded-xl text-lg shadow"
          >
            {dummyTree.label}
          </button>
          <div className="h-8 w-0.5 bg-gray-300" />
        </div>

        {/* Level 2 and Level 3 per branch */}
        <div className="flex space-x-24">
          {level2.map((node, i) => {
            const isSelected = path[0] === i;
            const level3 = node.children;

            return (
              <div key={i} className="flex flex-col items-center space-y-4">
                <button
                  onClick={() => selectLevel(0, i)}
                  className={`px-6 py-2 rounded-xl shadow text-lg transition ${
                    isSelected
                      ? "bg-blue-500 text-white"
                      : "bg-white border border-blue-500 text-blue-700 hover:bg-blue-100"
                  }`}
                >
                  {node.label}
                </button>

                {isSelected && level3 && (
                  <>
                    <div className="h-8 w-0.5 bg-gray-300" />
                    <div className="flex space-x-6 pt-2">
                      {level3.map((child, j) => (
                        <button
                          key={j}
                          onClick={() => selectLevel(1, j)}
                          className={`px-6 py-2 rounded-xl shadow text-lg transition ${
                            path[1] === j
                              ? "bg-blue-500 text-white"
                              : "bg-white border border-blue-300 text-blue-700 hover:bg-blue-100"
                          }`}
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
