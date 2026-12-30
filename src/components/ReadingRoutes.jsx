import { useState } from "react";
import { routes } from "../reader.js";

function storageKey(route) {
  return "nutshell.route." + route.id;
}

function readStep(route) {
  try {
    const saved = localStorage.getItem(storageKey(route));
    if (saved === "finished") return route.lessons.length;
    return Math.max(0, route.lessons.findIndex(item => item.id === saved));
  } catch {
    return 0;
  }
}

export default function ReadingRoutes({ openLesson }) {
  const [route, setRoute] = useState(() => {
    try {
      const current = localStorage.getItem("nutshell.lastRoute");
      return routes.find(item => item.id === current) ?? routes[0];
    } catch {
      return routes[0];
    }
  });
  const [steps, setSteps] = useState(() => Object.fromEntries(routes.map(r => [r.id, readStep(r)])));
  const [temporary, setTemporary] = useState(false);
  const position = steps[route.id];
  const finished = position === route.lessons.length;

  function saveStep(index) {
    setSteps(current => ({ ...current, [route.id]: index }));
    try {
      localStorage.setItem("nutshell.lastRoute", route.id);
      localStorage.setItem(storageKey(route), route.lessons[index]?.id ?? "finished");
    } catch {
      setTemporary(true);
    }
  }

  function start(index) {
    saveStep(index);
    openLesson({ route, start: index, saveStep });
  }

  return (
    <section aria-labelledby="route-title" className="mb-10 rounded-2xl border border-violet-300 bg-violet-50 p-4 dark:border-violet-800 dark:bg-violet-950/30 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl font-bold" id="route-title">Choose a reading route</h2>
        <a className="text-sm font-semibold underline" href="#glossary">Browse the glossary ↓</a>
      </div>
      <div role="group" aria-label="Reading route" className="my-4 flex flex-wrap gap-2">
        {routes.map(item => (
          <button key={item.id} type="button" onClick={() => setRoute(item)} aria-pressed={item === route}
            className="rounded-lg border border-violet-400 px-3 py-2 font-semibold aria-pressed:bg-violet-700 aria-pressed:text-white">
            {item.name}
          </button>
        ))}
      </div>
      <p aria-live="polite">{route.goal}</p>
      <ol className="my-4 grid gap-2 sm:grid-cols-2">
        {route.lessons.map((lesson, i) => (
          <li key={lesson.id}>
            <button type="button" onClick={() => start(i)} aria-current={position === i ? "step" : undefined}
              className="flex h-full w-full items-center gap-3 rounded-lg bg-white p-3 text-left text-sm font-semibold hover:underline aria-current:ring-2 aria-current:ring-violet-500 dark:bg-zinc-900">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-violet-100 text-violet-900">{i + 1}</span>
              {lesson.title}
            </button>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="rounded-lg bg-violet-700 px-4 py-3 font-semibold text-white hover:bg-violet-800"
          onClick={() => start(finished ? 0 : position)}>
          {finished ? "Read again" : position ? "Resume at step " + (position + 1) : "Start route"} →
        </button>
        <span className="text-sm" role="status">{finished ? "Route finished" : route.lessons.length + " steps"} · {temporary ? "Progress lasts until reload" : "Progress saved in this browser"}</span>
      </div>
    </section>
  );
}
