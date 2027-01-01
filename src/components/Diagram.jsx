import { useRef, useLayoutEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize, Minus, Plus } from "lucide-react";

// Each column of siblings is positioned relative to the unscaled drawing.
// Measure real labels so wrapping, citations and larger type move the curves too.
function connections(surface) {
  const lines = [];
  const origin = surface.getBoundingClientRect();
  const scale = origin.width / surface.offsetWidth;
  for (const column of surface.querySelectorAll(".branch-children")) {
    const parent = column.previousElementSibling.getBoundingClientRect();
    const x = (column.getBoundingClientRect().left - origin.left) / scale;
    const y = (parent.top + parent.height / 2 - origin.top) / scale;
    const gap = x - (parent.right - origin.left) / scale;
    for (const child of column.children) {
      const box = child.firstElementChild.getBoundingClientRect();
      const end = (box.top + box.height / 2 - origin.top) / scale;
      const middle = x - gap / 2;
      lines.push({
        id: child.firstElementChild.dataset.topic,
        active: child.children.length > 1,
        path: `M${x-gap} ${y} C${middle} ${y} ${middle} ${end} ${x} ${end}`,
      });
    }
  }
  return lines;
}

export default function Diagram({ children, name }) {
  const board = useRef(null);
  const surface = useRef(null);
  const drag = useRef(null);
  const anchor = useRef(null);
  const initial = useRef(true);
  const [scale, setScale] = useState(1);
  const [layout, setLayout] = useState({ width: 0, height: 0, lines: [] });

  useLayoutEffect(() => {
    const drawing = surface.current;
    function measure() {
      // A standalone topic temporarily hides the guide. Keep the last valid
      // measurements until ResizeObserver sees the diagram again.
      if (!drawing.offsetWidth || !board.current) return;
      setLayout({ available: board.current.clientWidth, width: drawing.offsetWidth, height: drawing.offsetHeight, lines: connections(drawing) });
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(drawing);
    observer.observe(board.current);
    drawing.querySelectorAll(".branch-label, .branch-children").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [children]);

  useLayoutEffect(() => {
    const panel = board.current;
    if (!layout.width) return;
    if (anchor.current) {
      const { x, y } = anchor.current;
      panel.scrollTo(x * scale - panel.clientWidth / 2, y * scale - panel.clientHeight / 2);
      anchor.current = null;
    } else if (panel.contains(document.activeElement)) {
      const label = document.activeElement.closest(".branch-label");
      if (!label) return;
      const box = label.getBoundingClientRect();
      const bounds = panel.getBoundingClientRect();
      // On narrow screens expose the new column, keeping the parent in view when possible.
      const child = label.nextElementSibling?.querySelector(".branch-label");
      const right = child?.getBoundingClientRect().right ?? box.right;
      if (right > bounds.right || box.left < bounds.left) {
        const offset = child && box.width < bounds.width
          ? Math.min(right - bounds.right + 12, box.right - bounds.left - 48)
          : box.left - bounds.left - 12;
        panel.scrollLeft += offset;
      }
      if (box.bottom > bounds.bottom || box.top < bounds.top)
        panel.scrollTop += box.top - bounds.top - Math.max(10, (bounds.height - box.height) / 2);
    } else if (initial.current && panel.scrollHeight > panel.clientHeight) {
      panel.scrollTop = (panel.scrollHeight - panel.clientHeight) / 2;
    }
    initial.current = false;
  }, [layout, scale]);

  function zoom(next) {
    const panel = board.current;
    const drawing = surface.current.getBoundingClientRect();
    const bounds = panel.getBoundingClientRect();
    if (next === scale) return;
    anchor.current = {
      x: (bounds.left + panel.clientWidth / 2 - drawing.left) / scale,
      y: (bounds.top + panel.clientHeight / 2 - drawing.top) / scale,
    };
    setScale(next);
  }

  function fit() {
    const panel = board.current;
    const height = parseFloat(getComputedStyle(panel).maxHeight);
    zoom(Math.min(1, panel.clientWidth / layout.width, (height - 2) / layout.height));
  }

  function begin(event) {
    if (event.pointerType === "touch" || event.button !== 0 ||
        event.target.closest("button,summary,a,details,p")) return;
    const panel = board.current;
    panel.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX + panel.scrollLeft, y: event.clientY + panel.scrollTop };
  }

  function pan(event) {
    if (!drag.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    board.current.scrollTo(drag.current.x - event.clientX, drag.current.y - event.clientY);
  }

  const wide = layout.width * scale > layout.available + 1;
  return (
    <>
      <div role="group" aria-label="Diagram controls" className="diagram-tools">
        <button aria-label="Zoom out" disabled={scale <= .25}
          onClick={() => zoom(Math.max(.25, scale - .15))}><Minus size={16}/></button>
        <button className="zoom-value" aria-label="Reset zoom" title="Reset zoom" onClick={() => zoom(1)}>
          {Math.round(scale * 100)}%
        </button>
        <button aria-label="Zoom in" disabled={scale >= 2}
          onClick={() => zoom(Math.min(2, scale + .15))}><Plus size={16}/></button>
        <button onClick={fit} aria-label="Fit diagram" title="Fit diagram"><Maximize size={15}/> Fit</button>
        {wide && <div className="diagram-arrows">
          <button aria-label="Scroll diagram left" onClick={() => board.current.scrollBy(-board.current.clientWidth * .65, 0)}><ChevronLeft size={18}/></button>
          <button aria-label="Scroll diagram right" onClick={() => board.current.scrollBy(board.current.clientWidth * .65, 0)}><ChevronRight size={18}/></button>
        </div>}
      </div>
      <div ref={board} className="map-board" tabIndex={0} role="region" aria-label={name + " diagram"}
        onPointerDown={begin} onPointerMove={pan} onLostPointerCapture={() => { drag.current = null; }}>
        <div className="diagram-size" style={{ width: layout.width * scale, height: layout.height * scale }}>
          <div ref={surface} className="diagram-surface" style={{ transform: "scale(" + scale + ")" }}>
            <svg aria-hidden="true" className="diagram-lines">
              {layout.lines.map(line => <path key={line.id} d={line.path} data-active={line.active}/>)}
            </svg>
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
