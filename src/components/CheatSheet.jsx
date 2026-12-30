import { useEffect, useRef } from "react";
import AsymmetricAlgorithmsCheatSheet from "../cheatsheets/AsymmetricAlgorithmsCheatSheet";
import AESCheatSheet from "../cheatsheets/AESCheatSheet";

const sheets = new Map([
  ["aes", AESCheatSheet],
  ["asymmetric-overview", AsymmetricAlgorithmsCheatSheet],
]);

export function hasCheatSheet(id) {
  return sheets.has(id);
}

export default function CheatSheet({ node, onBack }) {
  const dialog = useRef(null);
  const Sheet = sheets.get(node.id);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    return () => element.close();
  }, []);

  if (!Sheet) return null;
  return (
    <dialog ref={dialog} aria-label={node.name} onCancel={onBack}
      className="m-auto w-11/12 max-w-xl rounded-2xl bg-white p-6 text-gray-900 shadow-xl backdrop:bg-slate-950/60 dark:bg-gray-900 dark:text-white">
      <button type="button" onClick={() => { dialog.current.close(); onBack(); }} className="mb-5 font-medium underline">
        ← Back to mind map
      </button>
      <Sheet />
    </dialog>
  );
}
