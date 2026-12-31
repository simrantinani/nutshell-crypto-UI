import { Sprout, CodeXml, Orbit, ArrowUpRight, BookMarked } from "lucide-react";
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

  const [expanded, setExpanded] = useState(position > 0 && !finished);
  return (
    <section aria-labelledby="route-title" className="routes">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="route-title">Choose a reading route</h2>
        <a className="inline-flex items-center gap-2 text-sm font-semibold hover:underline" href="#glossary">
          <BookMarked size={16}/> Browse the glossary
        </a>
      </div>
      <div role="group" aria-label="Reading route" className="mt-4 grid gap-3 sm:grid-cols-3 lg:gap-4">
        {routes.map(item => {
          const Icon = {beginner: Sprout, developer: CodeXml, theory: Orbit}[item.id];
          const selected = expanded && item === route;
          const step = steps[item.id];
          return (
            <button key={item.id} type="button" className={"route-card " + item.id}
              onClick={() => { setRoute(item); setExpanded(!selected); }}
              aria-expanded={selected} aria-controls="route-steps">
              <span className="route-icon"><Icon size={23}/></span>
              <span className="step-count">{step === item.lessons.length ? "Finished" :
                step ? "Step " + (step+1) + " of " + item.lessons.length : item.lessons.length + " steps"}</span>
              <strong>{item.name} <ArrowUpRight size={18}/></strong>
              <span className="route-goal">{item.goal}</span>
            </button>
          );
        })}
      </div>
      <div id="route-steps" hidden={!expanded}>
      <h3 className="mt-5 font-bold">{route.name} route</h3>
      <ol className="my-4 grid gap-2 sm:grid-cols-2">
        {route.lessons.map((lesson, i) => (
          <li key={lesson.id}>
            <button type="button" onClick={() => start(i)} aria-current={position === i ? "step" : undefined}
              className="flex h-full w-full items-center gap-3 rounded-lg bg-white p-3 text-left text-sm font-semibold hover:underline aria-current:ring-2 aria-current:ring-teal-600 dark:bg-zinc-900">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-100 text-teal-900">{i + 1}</span>
              {lesson.title}
            </button>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="rounded-lg bg-teal-700 px-4 py-3 font-semibold text-white hover:bg-teal-800"
          onClick={() => start(finished ? 0 : position)}>
          {finished ? "Read again" : position ? "Resume at step " + (position + 1) : "Start route"} →
        </button>
        <span className="text-sm" role="status">{finished ? "Route finished" : route.lessons.length + " steps"} · {temporary ? "Progress lasts until reload" : "Progress saved in this browser"}</span>
      </div>
      </div>
    </section>
  );
}
