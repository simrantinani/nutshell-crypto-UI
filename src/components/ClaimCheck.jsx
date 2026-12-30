import { useState } from "react";
import { aead, proofDocs, modelDocs } from "../references.js";

const claims = [
  {
    question: "Can the gate recover the original passenger details from an unchanged record with the right inputs?",
    covered: true,
    reason: "Correctness means that decryption recovers what the issuer encrypted when the key, nonce, associated data and ciphertext match.",
    source: aead,
  },
  {
    question: "Does encryption hide the route ID sent as associated data?",
    covered: false,
    reason: "The route ID is authenticated but visible. The issuer would need to put it inside the encrypted message to keep it private.",
    source: aead,
  },
  {
    question: "Can the gate rely on authentication to detect a change to the associated route ID?",
    covered: true,
    reason: "The gate supplies that ID during decryption. A changed ID should cause authentication to fail except with the small probability allowed by the security bound.",
    source: proofDocs.properties,
  },
  {
    question: "Does successful authentication show that this is the ticket’s first use?",
    covered: false,
    reason: "An unchanged record can authenticate twice. Gates need a separate redemption check, such as a shared record of used ticket IDs.",
    source: aead,
  },
  {
    question: "The scanner logs the passenger’s name after decryption. Does the ticket’s encryption protect that log entry?",
    covered: false,
    reason: "The log contains a separate plaintext copy. The railway can omit the name from routine logs and limit access to any sensitive records it needs to keep.",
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
      <h3 id="claims-heading" className="text-xl font-semibold">What does the guarantee cover?</h3>
      <p className="mt-2">
        The railway uses authenticated encryption with associated data (AEAD). Passenger details are encrypted.
        The route ID travels in the clear as associated data. Assume the key stays secret and the issuer follows the nonce rules.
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
              {last ? "Try again" : "Next question →"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
