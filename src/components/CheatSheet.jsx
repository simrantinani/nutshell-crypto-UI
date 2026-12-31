import { X, ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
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
      className="note-dialog">
      <div className="note-bar">
        <span>{path?.name ?? node.name}</span>
        <button type="button" onClick={close} aria-label="Close notes"><X size={20}/></button>
      </div>
      {!lesson ? <div className="note-content"><AsymmetricAlgorithmsCheatSheet /></div> : (
        <>
          <div className="note-content">
            <div className="note-position">
              <span>{String(index + 1).padStart(2, "0")} / {String(path.lessons.length).padStart(2, "0")}</span>
              <select aria-label="Jump to section" value={index} onChange={event => move(Number(event.target.value))}>
                {path.lessons.map((item, i) =>
                  <option key={item.id} value={i}>{item.title}</option>)}
              </select>
            </div>
            <h2 ref={heading} tabIndex={-1} className="outline-none">{lesson.title}</h2>
          <p className="mt-3 font-semibold">{lesson.question}</p>
          <p className="mt-1">{lesson.answer}</p>
          {lesson.id === "aes" && <AESCheatSheet />}
          <p className="note-example">{lesson.example}</p>
          <p>{lesson.limit}</p>
          <p className="note-cite">
            <a className="font-semibold underline" href={lesson.source.source} target="_blank" rel="noopener noreferrer">
              {lesson.source.reference} <ArrowUpRight className="inline" size={15}/>
            </a>
            <span className="text-xs">Source checked {lesson.source.reviewed}</span>
          </p>
          </div>
          <div className="note-actions">
            {index > 0 && <button type="button" onClick={() => move(index - 1)}><ArrowLeft size={16}/> Previous</button>}
            <button type="button" className="ml-auto" onClick={() => move(index + 1)}>
              {index + 1 === path.lessons.length ? "Finish" : "Next"} <ArrowRight size={16}/>
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
