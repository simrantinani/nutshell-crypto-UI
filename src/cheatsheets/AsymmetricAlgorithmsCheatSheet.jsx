export default function AsymmetricAlgorithmsCheatSheet() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Asymmetric algorithms</h2>
      <p>Which job does the public key do? That question helps distinguish three common uses.</p>
      <dl className="space-y-3">
        <div>
          <dt className="font-semibold">Encryption</dt>
          <dd>A sender encrypts a message using the recipient’s public key. The recipient decrypts it with the matching private key. RSA-OAEP is one example.</dd>
        </div>
        <div>
          <dt className="font-semibold">Key encapsulation</dt>
          <dd>A sender uses a public key to produce a shared secret and a ciphertext. The recipient recovers the same secret from the ciphertext using the private key.</dd>
        </div>
        <div>
          <dt className="font-semibold">Digital signatures</dt>
          <dd>The signer uses a private key to sign a message. A verifier uses the corresponding public key to check the signature. The message can remain public. ECDSA uses elliptic curve cryptography (ECC). FIPS 186-5 retains the older DSA for verifying existing signatures.</dd>
        </div>
      </dl>
      <p>In each case, check how the public key is linked to the intended person or service.</p>
    </div>
  );
}
