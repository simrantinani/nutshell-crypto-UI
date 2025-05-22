import React, { useState, useEffect } from "react";
import { Sun, Moon, FolderTree, ChevronLeft, ChevronRight } from "lucide-react";
import AutoTreeDOM from "./components/AutoTreeDOM";
import CheatSheet from "./components/CheatSheet";
import { KeyManagementEntropy, SideChannelProtections, AdversarialCapabilities,TestingTools, VerificationTools, primitives,GroupParametersTree, SecurityGoalsAndProperties, SecurityAssumptions, HardnessAssumptions, FormalSecurityModels, asymmetric, KeyExchange, signatures, SymmetricAlgorithms, MathematicalStructures, BlockCiphers, modes,StreamCiphers, AEAD, PaddingSchemes, Protocols, Libraries, EncodingFormats, DesignTrustModels, ProofModelsAndTechniques} from "./mindMaps";

// Sidebar component
function Sidebar({ maps, collapsed, toggle }) {
  return (
<aside className="h-screen sticky top-0 z-40 flex flex-col bg-surface dark:bg-[#0f172a] border-r border-[#cbd5e1] dark:border-gray-700">

      <button
        onClick={toggle}
        className="h-10 w-full flex items-center justify-center hover:bg-primary/10 dark:hover:bg-primary-dark/20 transition"
        aria-label="Toggle sidebar"
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>

      <nav className="flex-1 overflow-y-auto px-2 space-y-2">
        {maps.map((m) => (
          <button
            key={m.name}
            onClick={() =>
              document.getElementById(m.name.replace(/\s+/g, "")).scrollIntoView({ behavior: "smooth" })
            }
            className="group w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium
                      text-node-text dark:text-white hover:bg-primary/10 dark:hover:bg-primary-dark/20
                      transition"
          >
            <FolderTree
              size={18}
className="text-primary dark:text-white shrink-0 group-hover:scale-110 transition"
            />
            {!collapsed && m.name}
          </button>
        ))}
      </nav>
    </aside>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [cheatSheetNode, setCheatSheetNode] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

const maps = [
  { id: "goals-threats",  name: "Goals and Threats" },
  { id: "primitives",     name: "Building Blocks" },
  { id: "modes-schemes",  name: "Modes and Support" },
  { id: "asymmetric",     name: "Algorithms" },
  { id: "protocols",      name: "Protocols" },
  { id: "libraries",      name: "Libraries" },
  { id: "under-the-hood", name: "Under the Hood" },
];

  return (
<div className="relative flex min-h-screen font-sans text-node-text dark:text-white bg-transparent dark:bg-[#0f172a]">
  {/* Light mode only: tiled background + gradient */}
{!darkMode && (
  <div className="fixed inset-0 -z-10 pointer-events-none select-none" aria-hidden="true">
    <div className="absolute inset-0 bg-[url('/data/img1.png')] bg-repeat bg-[length:1000px_1000px] opacity-[0.20]" />
    <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-white/90" />
  </div>
)}




     {/* 🔸 Foreground content above background */}
    <div className="relative z-10 flex flex-1">
      {/* Sidebar */}
      <Sidebar maps={maps} collapsed={sidebarCollapsed} toggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-50 w-full bg-surface/90 dark:bg-gray-800/80 backdrop-blur-sm border-b border border-muted dark:border-gray-700 shadow-soft">
          <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
            <h1 className="text-4xl font-heading font-bold tracking-tight mb-[0.5]">
Cryptography in a Nutshell</h1>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-muted dark:bg-gray-700 hover:bg-primary/20 dark:hover:bg-primary-dark/20 transition shadow-md"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-primary" />}
            </button>
          </div>
        </header>
{/* 🔹 Top Banner Section */}
<div className="w-full">
  <img
    src="/data/img6.png"
    alt="Cryptography Hero Banner"
    className="w-full h-[250px] sticky top-0 z-40  object-cover object-center select-top pointer-events-none"
    loading="eager"
  />
</div>
  {cheatSheetNode && (
  <CheatSheet node={cheatSheetNode} onBack={() => setCheatSheetNode(null)} />
)}

{!cheatSheetNode && (
    <div className="flex-1 flex justify-start">
<main className="relative w-full max-w-6xl py-10 lg:py-12 px-4 sm:px-8 lg:px-12 space-y-12 bg-transparent dark:bg-[#0f172a]">

  {/* Tiled background image as a separate layer */}
  {/* Main content sits above it */}
  <div className="relative z-10">
    {/* All your content starts here */}

  {/* Intro */}
  <section className="mb-10">
    <h2 className="text-3xl font-bold mb-2">Introduction</h2>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
Cryptography comprises a layered system of concepts, constructions, and standards. Its design involves components from multiple disciplines, including algebra, complexity theory, information theory, and protocol engineering. These components are not interchangeable; rather, they serve distinct purposes in a secure system. Understanding how these parts relate—what they assume, what they provide, and what depends on them—is essential to applying cryptography correctly.
The structure presented here organizes cryptographic mechanisms into conceptual layers. Each layer addresses a different stage in the transformation from abstract security goals to concrete, usable tools.    </p>
  </section>

<section id="goals-threats" className="mb-12 scroll-mt-24 mb-12">

  <h2 className="text-2xl font-bold mb-4">Security Goals and Threats</h2>

  <p className="mb-4 text-base text-gray-700 dark:text-gray-300">
Every cryptographic mechanism is built to uphold a particular notion of security. Understanding cryptography requires comprehending both what security properties systems must guarantee and the conditions under which these guarantees hold. 


  </p>

  {/* Security Goals */}
  <AutoTreeDOM
    raw={SecurityGoalsAndProperties}
    openCheatSheet={setCheatSheetNode}
    cheatSheetNode={cheatSheetNode}
  />
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
   Central to modern cryptography is the rigorous formalization of security properties.  Security goals define the essential protections a cryptographic mechanism must provide. 
   
 
Confidentiality ensures that sensitive data remains inaccessible to unauthorized parties. Formally, confidentiality is typically captured through notions such as indistinguishability under chosen plaintext attacks (IND-CPA), which guarantees that an adversary cannot differentiate between ciphertexts of known messages, even when allowed to select plaintexts for encryption. Stronger formulations, such as IND-CCA2, further constrain adversaries who can manipulate ciphertexts adaptively.
  </p>
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">

    Integrity complements confidentiality by ensuring the authenticity and correctness of data. It is formally expressed via existential unforgeability under chosen message attacks (EUF-CMA) for digital signatures and authentication codes, asserting that even extensive access to signatures or tags does not enable attackers to forge valid new messages.

Beyond confidentiality and integrity, cryptographic goals include non-malleability, preventing adversaries from modifying ciphertexts to produce meaningful related plaintexts, and broader notions of privacy, encompassing anonymity, unlinkability, and indistinguishability across various protocols.

  </p>

  {/* Adversarial Capabilities */}
  <AutoTreeDOM
    raw={AdversarialCapabilities}
    openCheatSheet={setCheatSheetNode}
    cheatSheetNode={cheatSheetNode}
  />


  <p className="mt-2 text-base text-gray-700 dark:text-gray-300">
  Cryptographic security definitions intrinsically rely on explicit assumptions about adversarial capabilities.  Adversarial models capture the assumptions about what an attacker can observe or manipulate.

At the simplest level, adversaries are modeled as either passive, merely observing interactions, or active, capable of intercepting, altering, or inserting data into cryptographic exchanges. Crucially, modern cryptography emphasizes the resilience of systems under powerful adaptive adversaries, who may choose their strategies dynamically, informed by previous interactions and outcomes. 
   
 Explicitly modeling adversaries clarifies the precise conditions under which cryptographic guarantees hold, enabling rigorous proofs of security claims. 
  </p>

  <p className="mt-2 text-base text-gray-700 dark:text-gray-300">
Threat models further classify adversaries based on their computational resources. Traditional models generally assume adversaries constrained by polynomial-time computation, reflecting realistic computational limitations. Increasingly, cryptographic research addresses scenarios involving quantum-enabled adversaries capable of exploiting quantum computing resources, requiring quantum-resistant cryptographic schemes.
  </p>
</section>


  {/* Core building blocks */}
  <section id="primitives" className="mb-12">
    <h2 className="text-2xl font-bold mb-2">Core Building Blocks</h2>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">

  
Modern cryptography is constructed from several tightly coupled foundational abstractions: mathematical structures, cryptographic primitives, formal models, and hardness assumptions.  

Mathematical structures supply the basis for cryptographic operations and time-tested difficult problems used to construct primitives. Primitives use these structures to realize functionalities like encryption, signing, hashing, or zero-knowledge proofs. 

  
Primitives are instantiated through carefully selected numerical parameters to realize practical, deployable cryptographic solutions.
  
    </p>

    
    <AutoTreeDOM raw={primitives} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />

    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">

     Cryptographic primitives are core mathematical objects or constructions that realize basic security functionalities. Primitives provide rigorously defined behaviors (such as confidentiality, authenticity, or commitment) that can be composed into larger constructions. Their design and composition require careful alignment with both underlying mathematical domains and anticipated threat models.     Each primitive is designed under specific assumptions, serves well-defined security goals, and fits into a larger scheme and protocol. 
     Even seemingly trivial differences in parameterization can render a primitive unsuitable for a particular use case.

        </p>    
 
   <AutoTreeDOM raw={GroupParametersTree} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
To translate abstract cryptographic constructs into practical, usable implementations, specific numeric parameters must be defined. These include selections of elliptic curves, sizes of finite fields, and choices of group structures. 
These parameter sets define the real-world cost of attacks and enable interoperability across systems.
Parameter sets are chosen to meet security thresholds while enabling efficient, standardized deployment across software and hardware systems.

Standardized parameter families facilitate interoperability and simplify deployment across diverse software and hardware environments.

  </section>



<section id="modes-schemes" className="mb-12">
  <h2 className="text-2xl font-bold mb-2">Modes and Support Mechanisms</h2>
  <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
  
    Beyond the core primitives, cryptographic implementations require construction mechanisms and support layers that adapt raw cryptographic operations to real-world usage. 
    While primitives provide the foundation for cryptographic design, their secure application depends on additional structural layers. 
    These include modes of operation, padding conventions, authenticated encryption schemes, and encoding formats—each addressing constraints not covered by the primitive in isolation. 
    In practice, much of the system’s robustness depends on how these surrounding mechanisms are configured and composed.  
  
 

 
  </p>

  {/* Modes of Operation */}
  <AutoTreeDOM raw={modes} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
  
  Block ciphers process fixed-size inputs. Modes of operation define how such ciphers can encrypt longer or variably sized messages. Basic modes like ECB lack semantic security and are generally avoided. Others, such as CBC and CTR, offer different trade-offs with respect to parallelizability, error propagation, and ciphertext malleability.

Authenticated modes such as GCM and CCM integrate encryption and integrity within a single construction. These modes are often preferred due to their performance and ease of use.
  
  </p>
  <AutoTreeDOM raw={KeyManagementEntropy} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
Cryptographic security presumes that keys are unpredictable, securely generated, and carefully managed. Entropy sources include operating system interfaces, hardware generators, and deterministic constructions like DRBGs. These are typically used to seed cryptographically secure pseudorandom generators.

Key wrapping formats standardize the encrypted storage of symmetric keys, while key storage often relies on hardware-backed modules or secure enclaves. Practical deployments also require support for key rotation, expiration, and revocation, all of which contribute to maintaining system security over time.

  </p>

  {/* Padding Schemes */}
  <AutoTreeDOM raw={PaddingSchemes} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">

Padding schemes serve to align input data with the structural requirements of cryptographic algorithms to preserve correctness and, where necessary, contribute to security. 
In block ciphers, padding extends plaintexts to match the block size.  
In public-key encryption and signature schemes, padding adds structure and randomness, and encodes auxiliary information needed by security proofs.   

The design of a padding method must account for unambiguous removal, resistance to oracle-based attacks, and compatibility with protocol framing.

      </p>
 {/* Padding Schemes */}
  <AutoTreeDOM raw={SideChannelProtections} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
Security proofs typically model adversaries as computationally bounded but otherwise passive.
Real cryptographic implementations must also consider threats from side-channel attacks, which exploit information leaked via physical characteristics such as timing, power consumption, or electromagnetic emissions. 
These attacks often bypass theoretical cryptographic assumptions entirely.

Mitigations include constant-time algorithms, masking techniques, and blinding of intermediate values. Some libraries incorporate these defenses directly; in other cases, they must be explicitly applied.  </p>
  {/* AEAD */}
  <AutoTreeDOM raw={AEAD} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
    AEAD schemes combine encryption and authentication in a single interface. They provide strong confidentiality and integrity guarantees while supporting associated data—metadata authenticated but not encrypted. AEAD is the modern standard for secure channel protocols and data-at-rest protection.
  </p>



  {/* Optional Future Additions (placeholders) */}
  {/*
    // Key Wrapping
    // Random Number Generators (DRBGs)
    // MACs / Auth Codes
    // Key Derivation Functions (KDFs)
  */}
</section>


<div className="h-px bg-border my-12" />



{/* Cryptographic Algorithms */}
<section id="asymmetric" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Cryptographic Algorithms</h2>
  <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
    Cryptographic algorithms implement the abstract goals and models described earlier, enabling encryption, authentication, and secure key agreement in practice. This section surveys both symmetric and asymmetric techniques, organized by their functional roles and structural properties.
  </p>

  {/* Asymmetric Encryption / KEM */}
  <AutoTreeDOM raw={asymmetric} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
    Asymmetric encryption schemes use key pairs to enable secure communication without prior secret sharing. Key encapsulation mechanisms (KEMs) further streamline this process, especially in hybrid cryptosystems. Classical methods like RSA coexist with quantum-resistant alternatives, including lattice- and code-based constructions.
  </p>

  {/* Key Exchange */}
  <AutoTreeDOM raw={KeyExchange} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
    Key exchange protocols establish shared secrets over untrusted networks. Traditional schemes rely on Diffie–Hellman over finite fields or elliptic curves, while post-quantum candidates explore isogeny graphs and lattice assumptions. These protocols are foundational to TLS, VPNs, and secure messaging systems.
  </p>

  {/* Signatures */}
  <AutoTreeDOM raw={signatures} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
    Digital signature schemes authenticate messages and verify origin and integrity. Classical techniques (e.g., RSA-PSS, ECDSA) remain dominant in many standards, while post-quantum alternatives—including lattice- and hash-based designs—are emerging as credible successors in the face of quantum threat models.
  </p>

  {/* Symmetric Algorithms */}
  <AutoTreeDOM raw={SymmetricAlgorithms} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
    Symmetric cryptography underpins high-speed encryption and authentication in most real-time systems. Algorithms are often derived from block ciphers (e.g., AES) or lightweight constructions tailored for constrained environments. Their security depends on confidentiality, indistinguishability, and resistance to side-channel leakage.
  </p>

  {/* Block Ciphers */}
  <AutoTreeDOM raw={BlockCiphers} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
    Block ciphers are fixed-size, keyed permutations forming the backbone of symmetric cryptography. Widely deployed standards like AES and Camellia coexist with regional and lightweight variants. Design goals include confusion, diffusion, and resistance to known cryptanalytic attacks.
  </p>

  {/* Stream Ciphers */}
  <AutoTreeDOM raw={StreamCiphers} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-2 text-base text-gray-700 dark:text-gray-300">
    Stream ciphers generate keystreams used to encrypt data bitwise or bytewise. Efficient and often suitable for constrained devices, they include modern constructions like ChaCha20 and legacy systems like RC4. Security depends on keystream unpredictability and synchronization guarantees.
  </p>
</section>


   <hr className="my-8 border-t border-black-300" />


{/* Protocols */}
<section id="protocols" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Protocols</h2>

  <AutoTreeDOM raw={Protocols} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />

  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    Cryptographic protocols orchestrate the interaction of primitives into end-to-end secure systems. They define how entities exchange messages, verify identities, agree on keys, or establish trust—often under adversarial conditions. From transport-layer security (e.g., TLS, SSH) to identity systems (OAuth, OpenID) and blockchain frameworks, protocols embody the operational logic of secure communication.
  </p>
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    The correctness and security of a protocol depend not only on the individual strength of its components, but also on their composition. Formal analysis—frequently in the Universal Composability (UC) framework or game-based models—seeks to uncover flaws in sequencing, negotiation, or assumptions. As real-world demands grow to include privacy, deniability, and forward secrecy, protocol design has become a major domain of modern cryptographic research.
  </p>
</section>
  {/* Encoding Formats */}
  <AutoTreeDOM raw={EncodingFormats} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
<p className="mt-2 text-base text-gray-700 dark:text-gray-300"> Every protocol relies on a well-defined grammar for the objects it transmits. <strong>Encoding formats</strong>—DER and PEM for X.509 certificates, CBOR and COSE for IoT payloads, JSON-based JOSE for web tokens—determine how keys, signatures, and handshake messages are serialised, length-delimited, and authenticated on the wire. A sound encoding not only guarantees unambiguous parsing across heterogeneous stacks; it also constrains adversarial input, closing entire classes of decoding and substitution attacks. Mastery of these formats is therefore as indispensable to protocol engineers as the underlying cryptographic algorithms themselves. </p>
  {/* ── Trust Premises ───────────────────────────────────────────── */}
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    No protocol is entirely self-sufficient; each inherits an initial <em>root of trust</em>—a certificate
    authority, a pre-shared secret, a common reference string, or an authenticated out-of-band channel.
    Identifying these premises is indispensable: they delimit the threat model and mark the boundary
    beyond which the protocol’s guarantees no longer apply.
  </p>

  {/* ── Post-Quantum Hybrid Note (optional but timely) ───────────── */}
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    Standards bodies are converging on <em>hybrid post-quantum profiles</em> (e.g., PQ-TLS, PQ-Noise)
    that combine classical key exchange with lattice- or code-based algorithms.  Such hybrids offer
    continuity of security across the transition to quantum-capable adversaries.
  </p>

  {/* ── Pointer to formal analysis section ───────────────────────── */}
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    A comprehensive treatment of trust models, composability, and reduction proofs appears in&nbsp;
    <a href="#under-the-hood" className="text-primary underline">
      Under&nbsp;the&nbsp;Hood
    </a>.
  </p>


<hr className="my-8 border-t border-black-300" />


{/* Libraries & Tools */}
<section id="libraries" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Libraries and Tools</h2>

  <AutoTreeDOM raw={Libraries} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    Cryptographic libraries abstract complex primitives into accessible, reusable software components. These range from low-level toolkits—like <strong>OpenSSL</strong>, <strong>libsodium</strong>, and <strong>RustCrypto</strong>—to high-level frameworks such as <strong>PyCA</strong>, <strong>BouncyCastle</strong>, and <strong>Google Tink</strong>, which promote safe defaults and developer-friendly APIs.
  </p>
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    Most modern languages offer native or ecosystem-supported bindings for cryptography, enabling integration in production systems with minimal overhead. These language-specific libraries—such as <strong>Node.js crypto</strong>, <strong>Java JCA</strong>, or <strong>.NET</strong>’s cryptographic APIs—often wrap lower-level implementations while providing idiomatic usage patterns.
  </p>
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    Alongside cryptographic engines, protocol and encoding libraries (e.g., <strong>JOSE</strong>, <strong>ASN.1</strong> parsers, <strong>JWT</strong> toolkits) handle the precise encoding, serialization, and decoding of keys, certificates, and tokens—critical for interoperability and standards compliance.
  </p>

  <AutoTreeDOM raw={TestingTools} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    Secure usage of cryptographic APIs cannot be assumed. Testing frameworks like <strong>Wycheproof</strong>, <strong>CryptoLint</strong>, and <strong>CryLogger</strong> aim to detect misuse patterns, unsafe defaults, and non-constant-time behavior across libraries. Fuzzers and tools like <strong>ctgrind</strong> are essential for validating robustness at the implementation level.
  </p>

  <AutoTreeDOM raw={VerificationTools} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    For higher assurance, formal verification frameworks enable symbolic proofs of correctness and security. Tools like <strong>F*</strong>, <strong>EasyCrypt</strong>, <strong>Coq</strong>, and <strong>ProVerif</strong> allow protocol designers to prove properties such as indistinguishability or unforgeability under well-defined adversarial models. These tools bridge cryptography and formal methods, enforcing trust at the level of logic.
  </p>
</section>


    <hr className="my-8 border-t border-black-300" />

  <section id="under-the-hood" className="mb-12 scroll-mt-24">

  <h2 className="text-2xl font-bold mb-2">Under the Hood: Assumptions and Proofs</h2>
       <AutoTreeDOM raw={MathematicalStructures} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
At the heart of cryptographic design lie mathematical structures such as finite fields, elliptic curves, lattices, and algebraic groups. These abstractions offer the algebraic environments in which cryptographic operations are defined and analyzed. Their selection dictates security properties and implementation feasibility.
  </p>
    <AutoTreeDOM raw={DesignTrustModels} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
    <AutoTreeDOM raw={FormalSecurityModels} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
      <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
 To rigorously assess cryptographic constructions, formal models specify attacker capabilities and define security guarantees, such as indistinguishability or unforgeability. These models serve as a bridge between abstract goals and provable properties, enabling the formal validation of primitives and protocols.
    </p>  
    <AutoTreeDOM raw={ProofModelsAndTechniques} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
     
   <AutoTreeDOM raw={HardnessAssumptions} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  Security proofs often reduce cryptographic security to well-studied computational problems believed to be intractable. These hardness assumptions—ranging from integer factorization to lattice problems—form the conjectural foundation upon which modern cryptographic confidence rests.

</section>
  </div>

</main>
</div>

)}
      </div>
    </div>
    </div>
  );

}



export default App;
