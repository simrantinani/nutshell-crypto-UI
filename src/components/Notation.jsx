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

export default function Notation({ lesson, topic }) {
  const id = topic.href === "#topic/asymmetric/oaep" ? "oaep" : lesson?.id;
  switch (id) {
    case "oaep":
      return (
        <Formula caption="Encryption of M under the recipient’s public key pk produces ciphertext C. The randomness and the agreed label are implicit.">
          <mi>C</mi><mo>←</mo><msub><FunctionName name="Enc"/><mi>pk</mi></msub>
          <mo>(</mo><mi>M</mi><mo>)</mo>
        </Formula>
      );
    case "ed25519":
      return (
        <Formula caption="The signing operation takes the private key sk and a message M and returns the signature σ. Verification uses the public key.">
          <mi>σ</mi><mo>=</mo><msub><FunctionName name="Sign"/><mi>sk</mi></msub>
          <mo>(</mo><mi>M</mi><mo>)</mo>
        </Formula>
      );
    case "x25519":
      return (
        <Formula caption="One party computes the shared value Z from its private scalar a and the peer’s public value B.">
          <mi>Z</mi><mo>=</mo><FunctionName name="X25519"/>
          <mo>(</mo><mi>a</mi><mo>,</mo><mi>B</mi><mo>)</mo>
        </Formula>
      );
    case "mlkem":
      return (
        <Formula caption="Encapsulation under the public encapsulation key ek returns a shared secret K and a ciphertext C. The sender transmits C.">
          <mo>(</mo><mi>K</mi><mo>,</mo><mi>C</mi><mo>)</mo><mo>←</mo>
          <FunctionName name="Encaps"/><mo>(</mo><mi>ek</mi><mo>)</mo>
        </Formula>
      );
    case "hkdf":
      return (
        <Formula caption="The extract stage applies HMAC to input key material I with salt s as the HMAC key. The resulting pseudorandom key P is the input key for expansion.">
          <mi>P</mi><mo>=</mo><msub><FunctionName name="HMAC"/><mi>s</mi></msub>
          <mo>(</mo><mi>I</mi><mo>)</mo>
        </Formula>
      );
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
