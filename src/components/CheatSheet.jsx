import { useEffect, useRef, useState } from "react";
import AsymmetricAlgorithmsCheatSheet from "../cheatsheets/AsymmetricAlgorithmsCheatSheet";
import AESCheatSheet from "../cheatsheets/AESCheatSheet";
import { lookupLesson } from "../cheatsheets/lessons.js";


export default function CheatSheet({ node, onBack }) {
  const dialog = useRef(null);
  const heading = useRef(null);
  const entry = lookupLesson(node.id);
  const [index, setIndex] = useState(node.start ?? entry?.index ?? 0);
  const path = node.route ?? entry?.path;
  const lesson = path?.lessons[index];

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    return () => element.close();
  }, []);

  useEffect(() => {
    if (!lesson) return;
    dialog.current.scrollTop = 0;
    heading.current.focus({ preventScroll: true });
  }, [lesson]);

  if (!lesson && node.id !== "asymmetric-overview") return null;

  function move(next) {
    node.saveStep?.(next);
    if (next === path.lessons.length) close();
    else setIndex(next);
  }

  function close() {
    dialog.current.close();
    onBack();
  }

  return (
    <dialog ref={dialog} aria-label={lesson?.title ?? node.name} onCancel={onBack}
      className="m-auto w-11/12 max-w-xl max-h-[88dvh] overflow-y-auto overscroll-contain rounded-2xl bg-white p-4 text-sm sm:text-base sm:p-7 text-gray-900 shadow-xl backdrop:bg-slate-950/60 dark:bg-gray-900 dark:text-white">
      <button type="button" onClick={close} className="mb-5 text-sm font-medium underline">
        ← Back to {node.route ? "reading routes" : node.fromGlossary ? "glossary" : "mind map"}
      </button>
      {!lesson ? <AsymmetricAlgorithmsCheatSheet /> : (
        <>
          <div className="flex justify-between gap-2 text-sm font-semibold text-violet-800 dark:text-violet-300">
            <span>{path.name}</span>
            <span className="shrink-0">{index + 1} / {path.lessons.length}</span>
          </div>
          <div aria-hidden="true" className="mt-2 mb-5 flex gap-1">
            {path.lessons.map((item, i) => (
              <span key={item.id} className={"h-1 flex-1 rounded " + (i <= index ? "bg-violet-500" : "bg-slate-200 dark:bg-slate-700")} />
            ))}
          </div>
          <h2 ref={heading} tabIndex={-1} className="text-2xl font-bold font-heading outline-none">{lesson.title}</h2>
          <p className="mt-3 font-semibold">{lesson.question}</p>
          <p className="mt-1">{lesson.answer}</p>
          {lesson.id === "aes" && <AESCheatSheet />}
          <p className="my-4 rounded-lg bg-sky-50 p-4 text-slate-900 dark:bg-slate-800 dark:text-sky-100">{lesson.example}</p>
          <p>{lesson.limit}</p>
          <p className="mt-4 text-sm">
            <a className="font-semibold underline" href={lesson.source.source} target="_blank" rel="noopener noreferrer">
              {lesson.source.reference} <span aria-hidden="true">↗</span>
            </a>
            <span className="ml-3">Source checked {lesson.source.reviewed}</span>
          </p>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-300 pt-4">
            {index > 0 && <button type="button" onClick={() => move(index - 1)} className="underline">Previous</button>}
            <button type="button" className="ml-auto rounded-lg bg-violet-700 px-4 py-2 font-semibold text-white hover:bg-violet-800"
              onClick={() => move(index + 1)}>
              {index + 1 === path.lessons.length ? "Finish" : "Next →"}
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
