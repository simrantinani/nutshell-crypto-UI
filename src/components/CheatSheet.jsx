import AsymmetricAlgorithmsCheatSheet from "../cheatsheets/AsymmetricAlgorithmsCheatSheet";
// ...import more as needed
import AESCheatSheet from "../cheatsheets/AESCheatSheet";



const cheatSheetComponents = {
  "Asymmetric Algorithms": AsymmetricAlgorithmsCheatSheet,
    "AES": AESCheatSheet, // Add this line

  // ...add more mappings
};

export default function CheatSheet({ node, onBack }) {
  const CustomSheet = cheatSheetComponents[node.name];

  return (
    <div className="w-screen px-8 py-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <button onClick={onBack} className="mb-6 ...">← Back to Mind Map</button>
      <h1 className="mb-4 text-2xl font-bold text-pink-600 dark:text-pink-400">
        {node.name} Cheat Sheet
      </h1>
      {CustomSheet ? <CustomSheet /> : (
        // fallback/default content
        <div>Default or placeholder content here.</div>
      )}
    </div>
  );
}