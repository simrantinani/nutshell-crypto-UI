import { useState } from "react";
import { trustDocs } from "../references.js";

const signers = [
  {
    label: "Local process",
    key: "The application loads the signing key into process memory and controls access to signing operations.",
    offline: "Signing remains available while the key is loaded.",
    source: trustDocs.storage,
  },
  {
    label: "Remote KMS",
    key: "The private key remains in a remote key management service. The service authorizes signing requests according to its key policy.",
    offline: "Signing requires a connection to the remote service.",
    source: trustDocs.signing,
  },
  {
    label: "Device keystore",
    key: "Android Keystore holds a device-specific key configured to require local user authentication.",
    offline: "Signing remains available after local authentication.",
    source: trustDocs.device,
  },
];

export default function DeploymentComparison() {
  const [signer, select] = useState(signers[1]);
  const [offline, setOffline] = useState(false);
  return (
    <section aria-labelledby="ticket-demo" className="my-6 rounded-xl border border-violet-300 bg-violet-50 p-4 dark:border-violet-800 dark:bg-violet-950/30 sm:p-6">
      <h3 id="ticket-demo" className="text-xl font-semibold">Key custody and network availability</h3>
      <p className="mt-2">Assume that the verifier already has a trusted copy of the public key. The availability of the signing operation depends on where the private key is held and how access to it is authorized.</p>
      <div role="group" aria-label="Signing architecture" className="my-4 flex flex-wrap gap-2">
        {signers.map(option => (
          <button key={option.label} type="button" aria-pressed={option === signer}
            onClick={() => select(option)}
            className="rounded-lg border border-violet-400 px-3 py-2 font-semibold aria-pressed:bg-violet-700 aria-pressed:text-white">
            {option.label}
          </button>
        ))}
      </div>
      <label className="inline-flex cursor-pointer items-center gap-2 py-2 font-semibold">
        <input type="checkbox" checked={offline} onChange={event => setOffline(event.target.checked)}
          className="h-5 w-5 accent-violet-700" />
        Network unavailable
      </label>
      <div aria-live="polite" aria-atomic="true">
        <p className="my-3">{signer.key}</p>
        <dl className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-white p-4 dark:bg-zinc-900">
            <dt className="mb-1 font-bold">Signing</dt>
            <dd>{offline ? signer.offline : "An authorized caller can request a signature."}</dd>
          </div>
          <div className="rounded-lg bg-white p-4 dark:bg-zinc-900">
            <dt className="mb-1 font-bold">Verification</dt>
            <dd>The verifier can check the signature locally. {offline
              ? "Only locally available revocation information can be consulted."
              : "The verifier can also query an online source for current revocation information, where available."}</dd>
          </div>
        </dl>
      </div>
      <a className="mt-4 inline-block underline" href={signer.source.source}>{signer.source.reference} ↗</a>
    </section>
  );
}
