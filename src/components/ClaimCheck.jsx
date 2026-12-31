import { useState } from "react";
import { aead, proofDocs, modelDocs } from "../references.js";

const claims = [
  {
    question: "Does decryption of an unmodified ciphertext with the original key, nonce and associated data recover the plaintext?",
    covered: true,
    reason: "Correctness means that decryption recovers what the issuer encrypted when the key, nonce, associated data and ciphertext match.",
    source: aead,
  },
  {
    question: "Does the confidentiality guarantee extend to the record identifier?",
    covered: false,
    reason: "The identifier is sent in the clear. AEAD authenticates associated data without encrypting it.",
    source: aead,
  },
  {
    question: "Does authentication cover a change to the record identifier supplied at decryption?",
    covered: true,
    reason: "The identifier enters the authentication check. A different value should cause verification to fail except with the probability allowed by the security bound.",
    source: proofDocs.properties,
  },
  {
    question: "Does successful verification establish that the record is fresh?",
    covered: false,
    reason: "The same record can authenticate more than once. Replay detection requires a separate mechanism, such as a record of previously accepted sequence numbers.",
    source: aead,
  },
  {
    question: "Does the confidentiality guarantee extend to plaintext written to an application log after decryption?",
    covered: false,
    reason: "The log is a separate copy of the plaintext outside the scope of the encryption scheme.",
    source: modelDocs.logging,
  },
];

export default function ClaimCheck() {
  const [answers, setAnswers] = useState([]);
  const [index, setIndex] = useState(0);
  const claim = claims[index];
  const answered = answers.length > index;
  const last = index === claims.length - 1;
  const correct = answers.filter((answer, i) => answer === claims[i].covered).length;

  function advance() {
    if (last) setAnswers([]);
    setIndex(last ? 0 : index + 1);
  }

  return (
    <section aria-labelledby="claims-heading" className="my-6 rounded-xl border border-violet-300 bg-violet-50 p-4 dark:border-violet-800 dark:bg-violet-950/30 sm:p-6">
      <h3 id="claims-heading" className="text-xl font-semibold">Scope of AEAD guarantees</h3>
      <p className="mt-2">
        Consider a record encrypted using authenticated encryption with associated data (AEAD).
        The record identifier is transmitted in the clear as associated data. Assume a secret key and compliance with the nonce requirements of the scheme.
      </p>
      <div className="mt-4 rounded-lg bg-white p-4 dark:bg-zinc-900">
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm font-semibold text-violet-700 dark:text-violet-300">Question {index + 1} of {claims.length}</p>
          <p className="my-3 font-semibold" id="current-claim">{claim.question}</p>
        </div>
        <div role="group" aria-labelledby="current-claim" className="flex flex-wrap gap-2">
          {[true, false].map(choice => (
            <button type="button" key={String(choice)} aria-pressed={answers[index] === choice}
              aria-disabled={answered} onClick={() => { if (!answered) setAnswers([...answers, choice]); }}
              className="rounded-lg border border-violet-400 px-4 py-2 font-semibold aria-pressed:bg-violet-700 aria-pressed:text-white">
              {choice ? "Yes" : "No"}
            </button>
          ))}
        </div>
        <div role="status" aria-atomic="true">
          {answered && (
            <>
              <p className="mt-4"><strong>{answers[index] === claim.covered ? "Correct." : claim.covered ? "The answer is yes." : "The answer is no."}</strong> {claim.reason}</p>
              {last && <p className="mt-2 font-bold">{correct} of {claims.length} correct</p>}
            </>
          )}
        </div>
        {answered && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <a className="underline" href={claim.source.source} target="_blank" rel="noopener noreferrer">{claim.source.reference} ↗</a>
            <button type="button" onClick={event => {
              event.currentTarget.closest("section").querySelector("button").focus({ preventScroll: true });
              advance();
            }} className="rounded-lg bg-violet-700 px-4 py-2 font-semibold text-white hover:bg-violet-800">
              {last ? "Repeat" : "Next question →"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
