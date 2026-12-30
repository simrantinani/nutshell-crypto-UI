import { useState } from "react";
import { docs } from "../references.js";

const examples = [
  {
    label: "CERTIFICATE",
    title: "X.509 certificate",
    detail: "Contains a public key, identifying information, a validity period and an issuer’s signature. The label alone cannot establish trust.",
  },
  {
    label: "PUBLIC KEY",
    title: "SubjectPublicKeyInfo",
    detail: "Contains a public key and its algorithm identifier. It has no certificate issuer, validity dates or certified service name.",
  },
  {
    label: "PRIVATE KEY",
    title: "Unencrypted private key",
    detail: "This label denotes private key information without an encryption layer. Base64 is reversible. Keep this file secret.",
    sensitive: true,
  },
  {
    label: "ENCRYPTED PRIVATE KEY",
    title: "Encrypted private key",
    detail: "Contains an encrypted private key and details of the encryption scheme. Keep the file and the means to unlock it protected.",
    sensitive: true,
  },
];

export default function PemLabels() {
  const [selected, setSelected] = useState(examples[0]);
  return (
    <section id="pem-labels" aria-labelledby="pem-title"
      className="mt-6 rounded-2xl border border-slate-300 bg-white p-4 sm:p-6 dark:border-slate-700 dark:bg-slate-900">
      <h3 id="pem-title" className="text-xl font-bold">What’s inside a PEM file?</h3>
      <p className="mt-1 text-sm">Choose a label to compare the objects. These examples show only the first line.</p>
      <div role="group" aria-label="PEM labels" className="my-4 flex flex-wrap gap-2">
        {examples.map(example => (
          <button key={example.label} type="button" aria-pressed={selected === example}
            onClick={() => setSelected(example)}
            className={"rounded-lg border px-3 py-2 font-mono text-xs font-semibold " +
              (selected === example ? "border-violet-700 bg-violet-700 text-white" :
                "border-slate-300 hover:bg-violet-50 dark:border-slate-600 dark:hover:bg-slate-800")}>
            {example.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <code className="block rounded-lg bg-slate-950 px-2 py-3 text-[10px] min-[380px]:text-xs text-sky-200 sm:text-sm">-----BEGIN {selected.label}-----</code>
        <p className={"mb-1 mt-4 font-semibold " + (selected.sensitive ? "text-amber-800 dark:text-amber-300" : "")}>
          {selected.title}
        </p>
        <p>{selected.detail}</p>
      </div>
      <a className="mt-4 inline-block text-sm underline" href={docs.pem.source} target="_blank" rel="noopener noreferrer">
        See the labels in {docs.pem.reference}
      </a>
    </section>
  );
}
