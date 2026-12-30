import { aes } from "../references.js";

export default function AESCheatSheet() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-2">AES (Advanced Encryption Standard)</h2>
      <ul className="list-disc pl-5">
        <li>Block cipher standardized by NIST in 2001</li>
        <li>Key sizes: 128, 192, or 256 bits</li>
        <li>Block size: 128 bits</li>
        <li>Widely used for symmetric encryption</li>
      </ul>
      <a className="mt-3 inline-block underline" href={aes.source} target="_blank" rel="noopener noreferrer">Read {aes.reference} at NIST</a>
    </div>
  );
}