import { useState } from "react";
import { trustDocs } from "../references.js";

const signers = [
  {
    label: "Local app",
    key: "The station app loads the signing key into memory. The app checks the clerk’s permissions.",
    offline: "The app can sign locally while the key is loaded.",
    source: trustDocs.storage,
  },
  {
    label: "Remote KMS",
    key: "The key stays in a remote key management service. A key policy lets the station app request signatures.",
    offline: "Issuance pauses. The station cannot reach the key service to request a signature.",
    source: trustDocs.signing,
  },
  {
    label: "Device keystore",
    key: "The station tablet holds a device-specific key in Android Keystore. This example requires the clerk to unlock its use.",
    offline: "The tablet can sign locally after the clerk authenticates.",
    source: trustDocs.device,
  },
];

export default function DeploymentComparison() {
  const [signer, select] = useState(signers[1]);
  const [offline, setOffline] = useState(false);
  return (
    <section aria-labelledby="ticket-demo" className="my-6 rounded-xl border border-violet-300 bg-violet-50 p-4 dark:border-violet-800 dark:bg-violet-950/30 sm:p-6">
      <h3 id="ticket-demo" className="text-xl font-semibold">Who signs the ticket?</h3>
      <p className="mt-2">The order is approved. The gate already has the right public key. Choose a signer, then disconnect the station from the internet.</p>
      <div role="group" aria-label="Ticket signer" className="my-4 flex flex-wrap gap-2">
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
        Station offline
      </label>
      <div aria-live="polite" aria-atomic="true">
        <p className="my-3">{signer.key}</p>
        <dl className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-white p-4 dark:bg-zinc-900">
            <dt className="mb-1 font-bold">Issue a new ticket</dt>
            <dd>{offline ? signer.offline : "The clerk can request a signature once the signer’s access checks pass."}</dd>
          </div>
          <div className="rounded-lg bg-white p-4 dark:bg-zinc-900">
            <dt className="mb-1 font-bold">Scan an existing ticket</dt>
            <dd>The gate can check the signature locally. {offline
              ? "It cannot check whether another station just redeemed the ticket."
              : "It can also ask the central service whether the ticket has been used."}</dd>
          </div>
        </dl>
      </div>
      <a className="mt-4 inline-block underline" href={signer.source.source}>{signer.source.reference} ↗</a>
    </section>
  );
}
