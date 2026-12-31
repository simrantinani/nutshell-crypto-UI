import { useState } from "react";
import { toolDocs, trustDocs } from "../references.js";

const tasks = [
  {
    label: "Connect over TLS",
    guidance: "HTTPS clients generally handle TLS negotiation internally. When using a lower-level interface, server name verification and the source of trusted roots require particular attention.",
    options: [toolDocs.pytls, toolDocs.gotls, toolDocs.rustls],
  },
  {
    label: "Encrypt a record",
    guidance: "For records that fit in memory, relevant considerations include the ciphertext format, key storage and compatibility after key rotation.",
    options: [toolDocs.tink, toolDocs.libsodium, toolDocs.fernet],
  },
  {
    label: "Use a device key",
    guidance: "Hardware support for a particular key type and requirements for user authentication vary by platform and device.",
    options: [toolDocs.cryptoKit, trustDocs.device, toolDocs.cng],
  },
  {
    label: "Read a file or token",
    guidance: "Parsing a token or key file establishes its structure. Establishing its origin requires a separate verification procedure.",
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
      <h3 id="picker-title" className="text-xl font-semibold">Library interfaces by task</h3>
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
