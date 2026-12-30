import { useState } from "react";
import { toolDocs, trustDocs } from "../references.js";

const tasks = [
  {
    label: "Connect over TLS",
    guidance: "Start with the HTTPS client in your runtime. If you need direct control of a TLS connection, check how the library verifies the server name and loads trusted roots.",
    options: [toolDocs.pytls, toolDocs.gotls, toolDocs.rustls],
  },
  {
    label: "Encrypt a record",
    guidance: "For a booking that fits in memory, compare the supported message formats, how the app stores keys and how it will read old records after rotation.",
    options: [toolDocs.tink, toolDocs.libsodium, toolDocs.fernet],
  },
  {
    label: "Use a device key",
    guidance: "Choose the platform first. Check whether the device can keep this type of private key in hardware and whether the user must approve each use.",
    options: [toolDocs.cryptoKit, trustDocs.device, toolDocs.cng],
  },
  {
    label: "Read a file or token",
    guidance: "Identify the object and its encoding first. Reading the fields of a token or key file alone tells you nothing about who created it.",
    options: [toolDocs.jose, toolDocs.pem, toolDocs.asn],
  },
  {
    label: "Check an implementation",
    guidance: "Compare outputs with published examples, then check how the implementation handles invalid inputs. Local tests and independent validation answer different questions.",
    options: [toolDocs.wycheproof, toolDocs.testvectors, toolDocs.nist],
  },
];

export default function LibraryPicker() {
  const [task, setTask] = useState(tasks[0]);
  return (
    <section className="my-6 rounded-xl border border-violet-300 bg-violet-50 p-4 dark:border-violet-800 dark:bg-violet-950/30 sm:p-6" aria-labelledby="picker-title">
      <h3 id="picker-title" className="text-xl font-semibold">What do you need to do?</h3>
      <div role="group" aria-label="Choose a task" className="my-4 flex flex-wrap gap-2">
        {tasks.map(item => (
          <button key={item.label} type="button" aria-pressed={task === item}
            onClick={() => setTask(item)}
            className="rounded-lg border border-violet-400 px-3 py-2 font-semibold aria-pressed:bg-violet-700 aria-pressed:text-white">
            {item.label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p>{task.guidance}</p>
        <ul className="mt-4 grid gap-3 xl:grid-cols-3">
          {task.options.map(item => (
            <li key={item.id} className="rounded-lg bg-white p-4 dark:bg-zinc-900 [overflow-wrap:anywhere]">
              <a className="font-bold underline" href={item.source} target="_blank" rel="noopener noreferrer">{item.name} ↗</a>
              <p className="mt-2 text-sm">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
