// Native MathML keeps the notation selectable and available without a CDN.
function FunctionName({ name }) {
  return <mi mathvariant="normal">{name}</mi>;
}

function Formula({ children, caption }) {
  return (
    <figure className="notation">
      <math display="block">{children}</math>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function Notation({ lesson }) {
  switch (lesson?.id) {
    case "aes":
      return (
        <Formula caption="For a fixed key K, AES permutes the set of 128-bit blocks. The subscript denotes the key.">
          <msub><mi>E</mi><mi>K</mi></msub><mo>:</mo>
          <msup><mrow><mo>{"{"}</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>{"}"}</mo></mrow><mn>128</mn></msup>
          <mo>→</mo>
          <msup><mrow><mo>{"{"}</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>{"}"}</mo></mrow><mn>128</mn></msup>
        </Formula>
      );
    case "sha256":
      return (
        <Formula caption="The digest of a message M has length 256 bits.">
          <mo>|</mo><FunctionName name="SHA-256"/><mo>(</mo><mi>M</mi><mo>)</mo><mo>|</mo>
          <mo>=</mo><mn>256</mn>
        </Formula>
      );
    case "hmac":
      return (
        <Formula caption="The tag T depends on both the shared key K and the message M.">
          <mi>T</mi><mo>=</mo><msub><FunctionName name="HMAC"/><mi>K</mi></msub>
          <mo>(</mo><mi>M</mi><mo>)</mo>
        </Formula>
      );
    case "gcm":
    case "tink_record":
    case "tink_context":
      return (
        <Formula caption="With key K and nonce N, encryption of message M authenticates the associated data A. Here C includes the tag.">
          <mi>C</mi><mo>=</mo><msub><FunctionName name="Enc"/><mi>K</mi></msub>
          <mo>(</mo><mi>N</mi><mo>,</mo><mi>M</mi><mo>,</mo><mi>A</mi><mo>)</mo>
        </Formula>
      );
    case "record_correctness":
      return (
        <Formula caption="For a valid ciphertext C produced from M, decryption recovers M with the same key K, nonce N and associated data A.">
          <msub><FunctionName name="Dec"/><mi>K</mi></msub>
          <mo>(</mo><mi>N</mi><mo>,</mo><mi>C</mi><mo>,</mo><mi>A</mi><mo>)</mo><mo>=</mo><mi>M</mi>
        </Formula>
      );
    default:
      return null;
  }
}
