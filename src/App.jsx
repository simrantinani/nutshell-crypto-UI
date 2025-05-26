import React, { useState, useEffect } from "react";
import { Sun, Moon, FolderTree, ChevronLeft, ChevronRight } from "lucide-react";
import AutoTreeDOM from "./components/AutoTreeDOM";
import CheatSheet from "./components/CheatSheet";
import { KeyManagementEntropy, SideChannelProtections, AdversarialCapabilities,TestingTools, VerificationTools, primitives,GroupParametersTree, SecurityGoalsAndProperties, HardnessAssumptions, FormalSecurityModels, asymmetric, KeyExchange, signatures, MathematicalStructures, BlockCiphers, modes,StreamCiphers, AEAD, PaddingSchemes, Protocols, Libraries, EncodingFormats, DesignTrustModels, ProofModelsAndTechniques} from "./mindMaps";

// Sidebar component
function Sidebar({ maps }) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter") {
      const query = searchQuery.trim().toLowerCase();
      if (!query) return;

      // Remove old highlights
      document.querySelectorAll("mark.search-highlight").forEach((mark) => {
        const parent = mark.parentNode;
        parent.replaceChild(document.createTextNode(mark.textContent), mark);
        parent.normalize();
      });

      // Search and highlight
      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: (node) =>
            node.nodeValue.toLowerCase().includes(query)
              ? NodeFilter.FILTER_ACCEPT
              : NodeFilter.FILTER_SKIP,
        }
      );

      const match = walker.nextNode();
      if (match) {
        const index = match.nodeValue.toLowerCase().indexOf(query);
        const originalText = match.nodeValue;

        const span = document.createElement("span");
span.innerHTML = `
  ${originalText.slice(0, index)}
  <mark class="search-highlight bg-yellow-300 ring-2 ring-accent rounded-sm px-1 transition-all duration-500">
    ${originalText.slice(index, index + query.length)}
  </mark>
  ${originalText.slice(index + query.length)}
`;

        match.parentNode.replaceChild(span, match);
        span.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  const filteredMaps = maps
    .map((section) => {
      const matchedChildren = section.children?.filter((child) =>
        child.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      const matchesSection = section.name.toLowerCase().includes(searchQuery.toLowerCase());
      if (matchesSection || matchedChildren.length > 0) {
        return {
          ...section,
          children: matchesSection ? section.children : matchedChildren,
        };
      }
      return null;
    })
    .filter(Boolean);

  return (
    <aside className="h-screen sticky top-0 z-40 flex flex-col bg-gradient-to-b from-[#f8fbff] to-[#e2e8f0] dark:from-[#0f172a] dark:to-[#1e293b] border-r border-border shadow-lg backdrop-blur-md">
      <div className="px-4 py-2">
        <input
          type="text"
          placeholder="Search topics..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleSearchKeyDown}
  className="mb-4 w-full px-3 py-2 pl-10 rounded-md border border-muted shadow-sm bg-white dark:bg-gray-800 text-sm text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition duration-200"
       />
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-0 space-y-0">
        {filteredMaps.map((m) => (
          <div key={m.id}>
            <button
              onClick={() =>
                document.getElementById(m.id)?.scrollIntoView({ behavior: "smooth" })
              }
              className="group w-full flex items-center gap-3 px-3 py-2 text-sm font-semibold text-node-text dark:text-white"
            >
              <FolderTree size={18} className="shrink-0" />
              <span>{m.name}</span>
            </button>

            {m.children?.map((child) => (
              <button
                key={child.id}
                onClick={() =>
                  document.getElementById(child.id)?.scrollIntoView({ behavior: "smooth" })
                }
                className="ml-6 w-full flex items-center text-sm px-3 py-1 text-muted-foreground hover:text-primary dark:hover:text-white"
              >
                <ChevronRight size={14} className="mr-2" />
                {child.name}
              </button>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}




function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [cheatSheetNode, setCheatSheetNode] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

const maps = [
  {
    id: "goals-threats",
    name: "Goals and Threats",
    children: [
      { id: "SecurityGoalsAndProperties", name: "Security Goals" },
      { id: "AdversarialCapabilities", name: "Adversarial Capabilities" },
    ],
  },
  {
    id: "primitives",
    name: "Building Blocks",
    children: [
      { id: "primitives", name: "Cryptographic Primitives" },
      { id: "GroupParametersTree", name: "Group Parameters" },
    ],
  },
  {
    id: "modes-schemes",
    name: "Modes and Support",
    children: [
      { id: "modes", name: "Modes of Operation" },
      { id: "PaddingSchemes", name: "Padding Schemes" },
      { id: "KeyManagementEntropy", name: "Key Management & Entropy" },
      { id: "SideChannelProtections", name: "Side-Channel Protections" },
    ],
  },
  {
    id: "asymmetric",
    name: "Algorithms",
    children: [
      { id: "asymmetric", name: "Asymmetric Encryption" },
      { id: "KeyExchange", name: "Key Exchange" },
      { id: "signatures", name: "Digital Signatures" },
      { id: "BlockCiphers", name: "Block Ciphers" },
      { id: "StreamCiphers", name: "Stream Ciphers" },
      { id: "AEAD", name: "AEAD Schemes" },
    ],
  },
  {
    id: "protocols",
    name: "Protocols and Encoding",
    children: [
      { id: "Protocols", name: "Protocols" },
      { id: "EncodingFormats", name: "Encoding Formats" },
    ],
  },
  {
    id: "trust",
    name: "Trust Models",
    children: [
      { id: "DesignTrustModels", name: "Design & Trust Models" },
      { id: "EncodingFormats-deployment", name: "Deployment Architectures" },
    ],
  },
  {
    id: "libraries",
    name: "Libraries and Tools",
    children: [
      { id: "Libraries", name: "Cryptographic Libraries" },
      { id: "VerificationTools", name: "Formal Verification Tools" },
      { id: "TestingTools", name: "Testing Tools" },
    ],
  },
  {
    id: "under-the-hood",
    name: "Under the Hood",
    children: [
      { id: "MathematicalStructures", name: "Mathematical Structures" },
      { id: "DesignTrustModels-underhood", name: "Design Trust Models" },
      { id: "FormalSecurityModels", name: "Formal Security Models" },
      { id: "ProofModelsAndTechniques", name: "Proof Techniques" },
      { id: "HardnessAssumptions", name: "Hardness Assumptions" },
    ],
  },
];


  return (
<div className="flex flex-col min-h-screen font-sans text-node-text dark:text-white bg-transparent dark:bg-[#0f172a]">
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
      <Sidebar maps={maps} />

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="relative w-full h-[250px]">
  {/* Banner content */}

 <div className="relative w-full h-[250px]">
  <img
    src="/data/img6.png"
    alt="Cryptography Hero Banner"
    className="absolute inset-0 w-full h-full object-cover object-center z-0"
  />
  <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/80 to-[#1e293b]/50 z-10" />
<div className="relative z-20 px-8 py-12 flex justify-between items-start">
        {/* Title + Subtitle container */}
      <div>
        <h1 className="text-5xl font-extrabold tracking-tight text-white font-heading drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]">
          Cryptography in a Nutshell
        </h1>
        <p className="text-xl text-white font-medium font-heading mt-5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
          Digestible Cryptography + Go-To Cheat Sheets
        </p>
      </div>

  <button
    onClick={() => setDarkMode(!darkMode)}
    className="p-2 rounded-full bg-muted dark:bg-gray-700 hover:bg-primary/20 dark:hover:bg-primary-dark/20 transition shadow-md"
    aria-label="Toggle dark mode"
  >
    {darkMode ? (
      <Sun className="h-5 w-5 text-yellow-400" />
    ) : (
      <Moon className="h-5 w-5 text-primary" />
    )}
  </button>
</div>
</div>

</header>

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
Cryptography is a structured discipline built from layered abstractions, each serving distinct roles in securing information. It draws on mathematics, computer science, and engineering to define, implement, and verify mechanisms that uphold specific security guarantees under defined threat models. These mechanisms are not interchangeable components; rather, they form a dependency hierarchy, where the strength and applicability of higher-level protocols depend on the correctness of lower-level primitives and assumptions.

This guide presents a systematic framework for navigating the field. It organizes cryptographic concepts by functional category and abstraction level, from foundational goals and adversarial models to deployed protocols and implementation tools. The aim is to clarify the relationships between components, expose the assumptions underpinning each layer, and highlight the critical decisions required to apply cryptography securely and correctly in practice.   </p>
  </section>
<div className="h-px bg-border my-12" />

<section id="goals-threats" className="mb-12 scroll-mt-24 mb-12">

  <h2 className="text-2xl font-bold mb-4">Security Goals and Threats</h2>

  <p className="mb-4 text-base text-gray-700 dark:text-gray-300">
Every cryptographic mechanism is built to uphold a particular notion of security. Understanding cryptography requires comprehending both what security properties systems must guarantee and the conditions under which these guarantees hold. 


  </p>

  {/* Security Goals */}
<div id="SecurityGoalsAndProperties">
  <AutoTreeDOM
    raw={SecurityGoalsAndProperties}
    openCheatSheet={setCheatSheetNode}
    cheatSheetNode={cheatSheetNode}
  />
</div>

  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
   Central to modern cryptography is the rigorous formalization of security properties.  Security goals define the essential protections a cryptographic mechanism must provide. 
   
 
Confidentiality ensures that sensitive data remains inaccessible to unauthorized parties. Formally, confidentiality is typically captured through notions such as indistinguishability under chosen plaintext attacks (IND-CPA), which guarantees that an adversary cannot differentiate between ciphertexts of known messages, even when allowed to select plaintexts for encryption. Stronger formulations, such as IND-CCA2, further constrain adversaries who can manipulate ciphertexts adaptively.
  </p>
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">

    Integrity complements confidentiality by ensuring the authenticity and correctness of data. It is formally expressed via existential unforgeability under chosen message attacks (EUF-CMA) for digital signatures and authentication codes, asserting that even extensive access to signatures or tags does not enable attackers to forge valid new messages.

Beyond confidentiality and integrity, cryptographic goals include non-malleability, preventing adversaries from modifying ciphertexts to produce meaningful related plaintexts, and broader notions of privacy, encompassing anonymity, unlinkability, and indistinguishability across various protocols.

  </p>

  {/* Adversarial Capabilities */}
<div id="AdversarialCapabilities">
  <AutoTreeDOM raw={AdversarialCapabilities} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>


  <p className="mt-2 text-base text-gray-700 dark:text-gray-300">
  Cryptographic security definitions intrinsically rely on explicit assumptions about adversarial capabilities.  Adversarial models capture the assumptions about what an attacker can observe or manipulate.

At the simplest level, adversaries are modeled as either passive, merely observing interactions, or active, capable of intercepting, altering, or inserting data into cryptographic exchanges. Crucially, modern cryptography emphasizes the resilience of systems under powerful adaptive adversaries, who may choose their strategies dynamically, informed by previous interactions and outcomes. 
   
 Explicitly modeling adversaries clarifies the precise conditions under which cryptographic guarantees hold, enabling rigorous proofs of security claims. 
  </p>

  <p className="mt-2 text-base text-gray-700 dark:text-gray-300">
Threat models further classify adversaries based on their computational resources. Traditional models generally assume adversaries constrained by polynomial-time computation, reflecting realistic computational limitations. Increasingly, cryptographic research addresses scenarios involving quantum-enabled adversaries capable of exploiting quantum computing resources.
  </p>
</section>

<div className="h-px bg-border my-12" />

  {/* Core building blocks */}
  <section id="primitives" className="mb-12">
    <h2 className="text-2xl font-bold mb-2">Core Building Blocks</h2>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">

  
Modern cryptography is constructed from several tightly coupled foundational abstractions: mathematical structures, cryptographic primitives, formal models, and hardness assumptions.  

Mathematical structures supply the basis for cryptographic operations and time-tested difficult problems used to construct primitives. Primitives use these structures to realize functionalities like encryption, signing, hashing, or zero-knowledge proofs. 

  
Primitives are instantiated through carefully selected numerical parameters to realize practical, deployable cryptographic solutions.
  
    </p>

    
<div id="primitives">
  <AutoTreeDOM raw={primitives} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">

     Cryptographic primitives are core mathematical functions that realize basic security functionalities. Primitives provide rigorously defined behaviors (such as confidentiality, authenticity, or commitment) and can be composed into larger constructions. Their design and composition require careful alignment with both underlying mathematical domains and anticipated threat models.     Each primitive is designed under specific assumptions, serves well-defined security goals, and fits into a larger scheme and protocol. 

        </p>    

<p className="mb-6 text-base text-gray-700 dark:text-gray-300">

By themselves, primitives are abstract constructions and not directly usable for cryptographic operations. For example, the AES primitive is a function applicable only to messages of the length of its input block size. To be used, primitives must be combined with support mechanisms such as padding schemes, modes of operation, and secure key generation algorithms. They further require concrete instantiation through numerical parameters, which define the specific mathematical structures and security levels.  
        </p>    



<div id="GroupParametersTree">
  <AutoTreeDOM raw={GroupParametersTree} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>
To translate abstract cryptographic constructs into practical, usable implementations, specific numeric parameters must be defined. These include selections of elliptic curves, sizes of finite fields, and choices of group structures. 
These parameter sets are chosen to meet security thresholds while enabling interoperable, efficient, standardized deployment across software and hardware systems.

Standardized parameter families facilitate interoperability and simplify deployment across diverse software and hardware environments.

  </section>

<div className="h-px bg-border my-12" />


<section id="modes-schemes" className="mb-12">
  <h2 className="text-2xl font-bold mb-2">Modes and Support Mechanisms</h2>
  <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
  
    Beyond the core primitives, cryptographic implementations require support layers that transform raw cryptographic functions to real-world algorithms. 
    These support mechanisms include modes of operation, padding conventions, authenticated encryption schemes, key generation and wrapping mechanisms, and encoding formats. Each of these support mechanisms addresses constraints not covered by the primitive in isolation. 
    In practice, much of the system’s robustness depends on how these surrounding mechanisms are configured and composed.  
  
 

 
  </p>

  {/* Modes of Operation */}
<div id="modes">
  <AutoTreeDOM raw={modes} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
  
  Block ciphers process fixed-size inputs. Modes of operation define how such ciphers can encrypt longer or variably sized messages. Basic modes like ECB lack semantic security and are generally avoided. Others, such as CBC and CTR, offer different trade-offs with respect to parallelizability, error propagation, and ciphertext malleability.

Authenticated modes such as GCM and CCM integrate encryption and integrity within a single construction. These modes are often preferred due to their performance and ease of use.
  
  </p>


  {/* Padding Schemes */}
<div id="PaddingSchemes">
  <AutoTreeDOM raw={PaddingSchemes} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">

Padding schemes serve to align input data with the structural requirements of cryptographic algorithms to preserve correctness and, where necessary, contribute to security. 
In block ciphers, padding extends plaintexts to match the block size.  
In public-key encryption and signature schemes, padding adds structure and randomness, and encodes auxiliary information needed by security proofs.   

The design of a padding method must account for unambiguous removal, resistance to oracle-based attacks, and compatibility with protocol framing.

      </p>


<div id="KeyManagementEntropy">
  <AutoTreeDOM raw={KeyManagementEntropy} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>

  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
Cryptographic security presumes that keys are unpredictable, securely generated, and carefully managed. Entropy sources include operating system interfaces, hardware generators, and deterministic constructions like DRBGs. These are typically used to seed cryptographically secure pseudorandom generators.

Key wrapping formats standardize the encrypted storage of symmetric keys, while key storage often relies on hardware-backed modules or secure enclaves. Practical deployments also require support for key rotation, expiration, and revocation, all of which contribute to maintaining system security over time.

  </p>

   {/* Side Channel Protections */}
<div id="SideChannelProtections">
  <AutoTreeDOM raw={SideChannelProtections} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
Security proofs typically model adversaries as computationally bounded but otherwise passive.
Real cryptographic implementations must also consider threats from side-channel attacks, which exploit information leaked via physical characteristics such as timing, power consumption, or electromagnetic emissions. 
These attacks often bypass theoretical cryptographic assumptions entirely.

Mitigations include constant-time algorithms, masking techniques, and blinding of intermediate values. Some libraries incorporate these defenses directly; in other cases, they must be explicitly applied.  </p>


</section>


<div className="h-px bg-border my-12" />



{/* Cryptographic Algorithms */}
<section id="asymmetric" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Cryptographic Algorithms</h2>
  <p className="mb-6 text-base text-gray-700 dark:text-gray-300">



Cryptographic algorithms are the mechanisms that instantiate and operationalize abstract security notions like confidentiality and authenticity in real systems. They implement primitive operations like encryption, digital signing, and key agreement using  mathematical structures coming from number theory, algebra, and combinatorics. 
These algorithms fall broadly into symmetric and asymmetric classes, differing in key structure, efficiency, and threat resilience. 
Symmetric schemes assume that both parties share a secret key established out-of-band or through some secure prior arrangement.
On the other hand, asymmetric algorithms make no prior trust assumption between parties and enable secure initialization in open networks.
These enable the establishment of shared keys for symmetric encryption, direct asymmetric encryption of messages, and verification of signatures without a priori access to shared secret material. The security rests on problems presumed hard to reverse, such as factoring or lattice decoding.
  </p>

  {/* Asymmetric Encryption / KEM */}
<div id="asymmetric">
  <AutoTreeDOM raw={asymmetric} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>

  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
  
  Asymmetric encryption schemes use key pairs to enable secure communication between parties who have never interacted before. 
  These schemes rely on mathematically linked key pairs: a public key, distributed openly, and a private key, kept secret. 
  While anyone can encrypt messages using the public key, only the holder of the private key can decrypt them.
  
  In practice, most systems use asymmetric encryption not to encrypt large messages directly, but rather to securely trasnport or establish symmetric keys. 
 A key encapsulation mechanism (KEM) wraps a freshly generated symmetric key in an asymmetric envelope, allowing efficient and secure trasnport to another party.
 Similarly, key exchange algorithms allow for the establishment of a shared secret between two parties, even in the presence of an eavesdropper.

  </p>

  {/* Key Exchange */}
<div id="KeyExchange">
  <AutoTreeDOM raw={KeyExchange} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>

  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
  Key exchange algorithms allow two parties to establish a shared secret over an untrusted channel, without prior coordination or shared credentials. 
  Unlike encryption and KEM schemes, where the sender uses the recipient’s public key, key exchange is a mutual negotiation, where both sides contribute ephemeral randomness to derive a common secret key.
 The classical foundation lies in the Diffie–Hellman family, which operates in cyclic groups derived from finite fields (FFDHE) or elliptic curves (ECDHE).
 These protocols offer forward secrecy when ephemeral keys are used: compromise of long-term keys does not retroactively expose past session data.
 
 Beyond the hardness of underlying mathematical problems, key exchange algorithms must be resistant to man-in-the-middle attacks, support authentication, and ensure that both parties influence the final key. 
 These requirements are often met through integration with digital signatures, certificates, or pre-shared keys.
  </p>

  {/* Signatures */}
<div id="signatures">
  <AutoTreeDOM raw={signatures} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
  
  Digital signatures provide verifiable cryptographic proofs of authenticity and integrity of messages.
  They allow a sender to generate a unique tag derived from the message and their private key, which can be publicly verified using the corresponding public key. 
  This guarantees that the message originated from the legitimate source and has not been altered in transit.
Signatures operate asymmetrically—anyone can verify a signature using the public key, but only the holder of the private key can produce it.
Signature schemes are embedded in the trust architecture of the internet: from software update mechanisms and certificate chains to digital contracts and legal authentication. 
Classical techniques (e.g., RSA-PSS, ECDSA) remain dominant in many standards, while post-quantum alternatives,including lattice- and hash-based designs, are emerging as credible successors in the face of quantum threat models.
  </p>

  {/* Block Ciphers */}
<div id="BlockCiphers">
  <AutoTreeDOM raw={BlockCiphers} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
 Symmetric cryptography forms the backbone of most practical cryptographic systems, offering high-speed, low-latency operations essential for real-time encryption and authentication. 
  Symmetric cryptography relies on a shared secret key known to both communicating parties, for both encryption and message authentication. 
The simplicity of this setup affords significant performance advantages over asymmetric alternatives, particularly in bandwidth- or computation-sensitive contexts.
 </p>
   <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">

As described above, block ciphers are symmetric primitives that define deterministic, reversible transformations: fixed-size blocks of plaintext are mapped to ciphertext under transformations using a secret key.
When paired with suitable modes of operation, block ciphers transform from basic primitives to 
complete cryptographic algorithms that can securely encrypt data of arbitrary length.

The Advanced Encryption Standard (AES), with its 128-bit block size and variable key lengths, is the most widely deployed example. 
AES supports key sizes of 128, 192, and 256 bits, and can be used with many different modes of operation.
  </p>



  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
Security of a block cipher rests on resisting a range of attacks: linear and differential cryptanalysis, related-key attacks, biclique methods, and more recently, side-channel leakage in physical implementations. 
Achieving strong diffusion and nonlinearity is critical, as is rigorous vetting of key schedules and round functions.   </p>

  {/* Stream Ciphers */}
<div id="StreamCiphers">
  <AutoTreeDOM raw={StreamCiphers} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>

  <p className="mt-2 text-base text-gray-700 dark:text-gray-300">
Stream ciphers encrypt data by generating a pseudorandom keystream that is combined with plaintext via XOR operations, typically one bit or byte at a time. Unlike block ciphers, which operate on fixed-size chunks, stream ciphers are designed for continuous, sequential processing.
ChaCha20, a modern stream cipher with strong diffusion and resistance to timing attacks, has largely supplanted older, vulnerable designs like RC4.
The security of stream ciphers relies on the unpredictability of the keystream and the uniqueness of the nonce or initialization vector; reusing keystreams can lead to catastrophic leakage.

Stream ciphers can be broadly categorized into synchronous and self-synchronizing types. Synchronous ciphers, such as ChaCha20 or Salsa20, produce keystreams independent of the plaintext or ciphertext, requiring strict synchronization between sender and receiver. 
In contrast, self-synchronizing ciphers (like cipher feedback mode, CFB) adjust based on previous ciphertext blocks, offering resilience to certain transmission errors. 
Internally, many stream ciphers rely on structures like linear-feedback shift registers (LFSRs), nonlinear functions, or ARX (add-rotate-xor) constructions to ensure diffusion and nonlinearity.

 </p>

 {/* AEAD */}
<div id="AEAD">
  <AutoTreeDOM raw={AEAD} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>

  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
    
  Authenticated Encryption with Associated Data (AEAD) is a modern cryptographic abstraction that integrates confidentiality and integrity into a single operation. 
  
  Block and stream ciphers only provide confidentiality—they conceal the content of messages but do not protect against tampering. 
  If an adversary alters a ciphertext encrypted using a plain block or stream cipher, the result may be accepted as valid, leading to incorrect or maliciously modified outputs.
  Traditional designs often required pairing encryption with separate message authentication codes (MACs). However, such composed primitives have proven to be highly prone to implementation errors. 
   </p> <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
  AEAD addresses the separation between encrypting a message and verifying its authenticity.
  AEAD schemes produce both a ciphertext and a tag (or MAC), which must verify correctly during decryption; otherwise, the output is rejected entirely.
  They also support associated data, information (like headers and metadata) that needs to stay visible to intermediate systems (like network routers), but must still be authenticated to detect tampering.
  The output tag of the AEAD algorithm represents a cryptographic checksum over both the ciphertext and the plaintext associated data. 
    </p>

</section>

<div className="h-px bg-border my-12" />

{/* Protocols and Encodings*/}
<section id="protocols" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Protocols and Encoding</h2>

  <p className="mt-2 text-base text-gray-700 dark:text-gray-300">
A protocol is a set of rules that defines how entities communicate within a system, turning a series of actions into a predictable, interoperable process. 
This can mean how web browsers retrieve pages (HTTP), how devices exchange packets (IP), or how email gets delivered (SMTP).
Cryptographic protocols are structured procedures combining cryptographic operations, state transitions, and error handling, 
which must remain coherent even when exposed to tampering, replay, or delay.

Equally important as the message flow is the encoding, which defines how abstract data like keys, counters, signatures is represented in bytes. 
Encoding formats like ASN.1, DER, CBOR, and TLS record layers serve to serialize cryptographic state into transportable structures, ensuring consistency across platforms and implementations. 
 </p>
<div id="Protocols">
  <AutoTreeDOM raw={Protocols} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    
Cryptographic protocols orchestrate the interaction of primitives into secure systems by defining concrete message flows, encoding requirements, and negotiation and upgrade logic.  
They define how entities exchange messages, verify identities, agree on keys, or establish trust under adversarial conditions. 
    The correctness and security of a protocol depend not only on the individual strength of its components, but also on their composition. 
    As real-world demands grow to include privacy, deniability, and forward secrecy, protocol design has become a major domain of modern cryptographic research.
  To mitigate protocol-level vulnerabilities and risks, modern protocol design is increasingly grounded in formal analysis. 
  </p>
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
Widely deployed cryptographic protocols include TLS for secure web traffic, SSH for authenticated remote access, and the Signal Protocol for end-to-end encrypted messaging. 
At the infrastructure layer, VPNs use IPsec or WireGuard to secure traffic across untrusted networks.
Identity systems rely on OAuth 2.0 and OpenID Connect to delegate access securely across domains. These protocols integrate cryptographic primitives into structured message flows designed to resist real-world threats.  
Blockchain protocols like Bitcoin and Ethereum embed cryptographic consensus and digital signatures to enable decentralized trust. </p>

  {/* Encoding Formats */}
<div id="EncodingFormats">
  <AutoTreeDOM raw={EncodingFormats} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>

  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
 Every protocol relies on a well-defined grammar for the objects it transmits. This grammar is captured by a corresponding encoding scheme.
 Cryptographic algorithms operate on structured data like bitstrings, integers, and group elements.
In practical systems, these entities must be serialized into byte-level formats for storage, transmission, and interoperation.
 Raw keys, ciphertexts, or certificates must therefore be represented in formats that are portable, unambiguous, and compatible with diverse software and transport layers.
 Encoding schemes serve as the interface layer between cryptographic constructs and the environments in which they operate. 
  </p>
   <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
 For example, Base64 encoding, for instance, transforms binary data into ASCII strings—ensuring safe transmission over protocols that are text-based or whitespace-sensitive. 
 Standard encodings such as DER (Distinguished Encoding Rules) or PEM are used for public key formats and certificates to enforce deterministic and interoperable representations
Encoding also interacts with padding, randomness, and structural markers that may be required by cryptographic schemes. 
In RSA encryption, for instance, standards like PKCS#1 v1.5 and OAEP define specific byte-level layouts for plaintexts, incorporating padding, hashes, and length fields in ways that are essential to resisting adaptive chosen-ciphertext attacks.
  </p>
</section>

<div className="h-px bg-border my-12" />


{/* Trust Models and Deployment Architectures*/}
<section id="trust" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Trust Models and Deployment Architectures</h2>

  <p className="mt-2 text-base text-gray-700 dark:text-gray-300">
Cryptographic protocols establish mechanisms for secure communication, but their security guarantees ultimately depend on how trust is introduced, managed, and verified within a system.
In particular, the question of which public key corresponds to which entity, and who attests to that binding, is foundational.
Trust and deployment models specify the environment in which cryptographic systems are instantiated. They define how public keys are bound to identities, how credentials are verified, and what assumptions users and systems are expected to accept. 
 </p>
<div id="DesignTrustModels">
  <AutoTreeDOM raw={DesignTrustModels} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
  Trust models govern how entities in a system establish and evaluate the authenticity of cryptographic credentials. 
  They define the assumptions and structures under which a participant decides to accept a public key, a certificate, or an attestation as valid. 
  In centralized settings, this often takes the form of certificate hierarchies rooted in trusted authorities, such as in X.509-based PKI.
   Alternative models include web-of-trust systems, in which trust is decentralized and transitive, and out-of-band verification schemes tailored for peer-to-peer applications. 
  The choice of trust model reflects a system’s threat assumptions, administrative control, and usability requirements, shaping how identity, authorization, and revocation are managed across its lifecycle. 
  </p>

</section>
  {/* Deployment Architectures */}
  <AutoTreeDOM raw={EncodingFormats} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    Deployment architectures give physical and procedural form to the abstract assumptions codified in trust models. 
    They define where keys are generated and stored, how cryptographic operations are distributed across clients, servers, and hardware modules, and what trust boundaries are enforced at runtime. 
    In centralized architectures, such as those based on public key infrastructures (PKIs), trust is anchored in a small number of well-known authorities that issue and revoke certificates.
    Federated architectures, which are used in systems like SAML or OpenID Connect, distribute trust across domains, allowing each organization or service provider to manage its own users and credentials while relying on shared protocols for interoperability.
    In hardware-rooted architectures, cryptographic keys are stored and executed within secure hardware, such as Trusted Platform Modules (TPMs), secure elements, or Hardware Security Modules (HSMs).
Decentralized systems like blockchans replace centralized roots of trust with consensus among distributed nodes, while systems like Key Transparency, Certificate Transparency, and Rekor introduce public logs that allow clients to verify key bindings and detect equivocation.
</p>
<div className="h-px bg-border my-12" />

{/* Libraries & Tools */}
<section id="libraries" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Libraries and Tools</h2>

  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
   While cryptographic theory defines the foundations of secure computation, real-world deployment depends on robust, accessible implementations exposed to developers and users.
  Cryptographic libraries abstract complex, low-level cryptographic operations into accessible, reusable interfaces, embedding decades of research, optimization, and engineering judgment into components that can be used with a few lines of code.   
While cryptographic libraries bring theoretical constructs into software, verification and analysis tools are essential to ensuring their correctness, soundness, and resilience under adversarial scrutiny. 
These tools operate at the intersection of cryptography and formal methods, enabling practitioners to prove that protocols and implementations uphold their intended security properties  </p>

<div id="Libraries">
  <AutoTreeDOM raw={Libraries} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
Implementation libraries form the operational backbone of applied cryptography. 
 At the foundational level, libraries such as OpenSSL, libsodium, and RustCrypto provide performant, battle-tested implementations of symmetric and asymmetric primitives, key management routines, and cryptographic protocols. These are often written in systems languages like C or Rust to maximize speed and control, and are hardened against a wide range of practical attack vectors.
    These range from low-level toolkits like <strong>OpenSSL</strong>, <strong>libsodium</strong>, and <strong>RustCrypto</strong> to high-level frameworks such as <strong>PyCA</strong>, <strong>BouncyCastle</strong>, and <strong>Google Tink</strong>.
</p>


  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    Most modern languages offer native or ecosystem-supported bindings for cryptography, enabling integration in production systems with minimal overhead. These language-specific libraries—such as <strong>Node.js crypto</strong>, <strong>Java JCA</strong>, or <strong>.NET</strong>’s cryptographic APIs—often wrap lower-level implementations while providing idiomatic usage patterns.
    Alongside cryptographic engines, protocol and encoding libraries (e.g., <strong>JOSE</strong>, <strong>ASN.1</strong> parsers, <strong>JWT</strong> toolkits) handle the precise encoding, serialization, and decoding of keys, certificates, and tokens—critical for interoperability and standards compliance.
  </p>

<div id="VerificationTools">
  <AutoTreeDOM raw={VerificationTools} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    Formal verification tools elevate confidence in cryptographic systems by enabling rigorous, logic-based analysis of correctness and security properties. 
    Unlike testing, which examines particular executions, verification attempts to prove that a property holds across all possible executions within a formal model. 
    Tools such as F*, EasyCrypt, Coq, Tamarin, and ProVerif support symbolic and computational proofs for primitives and protocols alike, ranging from memory safety to cryptographic soundness. 
    These frameworks are especially valuable in high-assurance contexts, where vulnerabilities are unacceptable and manual review is infeasible. 
    By encoding algorithms as mathematical objects and verifying them against adversarial models, formal methods bridge the gap between specification and implementation, offering strong, machine-checked guarantees.
    
    </p>
</section>

<div id="TestingTools">
  <AutoTreeDOM raw={TestingTools} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>

  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
  Cryptographic systems often fail on the software implementation level.
  Side effects, edge cases, and accidental misuse regularly undermine otherwise sound constructions. 
  To mitigate these risks, testing tools play a central role: they evaluate the behavior of cryptographic libraries and applications under conditions that reflect both intended use and adversarial manipulation. 
Testing tools generally operate at two levels. Some focus on implementation-level correctness, validating that cryptographic primitives behave as specified across edge cases and malformed inputs. 
Other tools address misuse detection, analyzing whether cryptographic APIs are invoked safely. 
Some testing frameworks also incorporate dynamic analysis, observing how cryptographic functions behave at runtime.
  </p>



<div className="h-px bg-border my-12" />

  <section id="under-the-hood" className="mb-12 scroll-mt-24">
  <h2 className="text-2xl font-bold mb-2">Under the Hood: Assumptions and Proofs</h2>


Cryptographic systems derive their strength from explicit mathematical foundations. 
At every level—from primitives to protocols—rigorous analysis connects practical functionality to underlying theoretical guarantees. 
This section outlines the structural underpinnings of modern cryptography: the mathematical domains in which cryptographic schemes operate, the formal models used to define security, and the computational assumptions on which proofs of security are built.
<div id="MathematicalStructures">
  <AutoTreeDOM raw={MathematicalStructures} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>

    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
At the core lie the mathematical structures that give shape to cryptographic operations. Finite fields, elliptic curves, cyclic groups, lattices, and error-correcting codes constitute the algebraic environments within which keys, operations, and security properties are defined. 
These structures govern both the efficiency and security of a system. 
For example, the group structure of elliptic curves underpins the hardness of the discrete logarithm problem in ECC, while lattices support emerging post-quantum constructions through problems like Learning With Errors (LWE).  </p>
    <AutoTreeDOM raw={DesignTrustModels} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">

Cryptographic design is inseparable from the assumptions it makes about its operating 
environment. Trust models articulate the boundaries within which a system is expected to 
function securely: which entities are honest, which components are adversarial, and what 
behaviors are assumed or guaranteed. These models may be implicit—baked into protocol logic—or
explicit, shaping system design at every layer. A protocol assuming a trusted third party, 
for instance, encodes different failure modes than one built for peer-to-peer anonymity. 
Design models go further, embedding architectural assumptions about identity management, 
key distribution, or device integrity. The interplay between trust and design informs
the threat models adopted, the formal guarantees sought, and the level of assurance 
that proofs can offer.
 </p>  
    
    
<div id="FormalSecurityModels">
  <AutoTreeDOM raw={FormalSecurityModels} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>

      <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
To evaluate the security of a construction, cryptography employs formal models that describe both the capabilities of an adversary and the desired security guarantees of a scheme.
 These models articulate notions such as indistinguishability under chosen-plaintext attack (IND-CPA), unforgeability under chosen-message attack (UF-CMA), and forward secrecy. 
 Security definitions are typically framed using game-based approaches or simulation-based frameworks such as Universal Composability (UC), which ensure that a construction behaves indistinguishably from an ideal functionality under a specified threat model.    </p>  
<div id="ProofModelsAndTechniques">
  <AutoTreeDOM raw={ProofModelsAndTechniques} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>
        <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
 
     Security proofs within these models take the form of reductions: arguments showing that if an adversary could break the cryptographic scheme, then they could also solve a known hard problem. 
     These proofs may be tight (quantifying a direct relationship between adversarial advantage and problem hardness) or asymptotic (bounding adversarial success in probabilistic terms). 
     Proofs also vary by model strength: standard model proofs avoid idealizations, while random oracle model proofs assume ideal hash functions to simplify analysis. </p>  
<div id="HardnessAssumptions">
  <AutoTreeDOM raw={HardnessAssumptions} openCheatSheet={setCheatSheetNode} cheatSheetNode={cheatSheetNode} />
</div>
Security reductions ultimately rest on computational hardness assumptions—beliefs that specific mathematical problems cannot be efficiently solved. 
Classic assumptions include integer factorization, discrete logarithms, and elliptic curve discrete logarithms. 
Post-quantum candidates rely on problems like LWE, Ring-LWE, and code-based decoding.
   The cryptographic community continually evaluates these assumptions based on algorithmic advances and empirical scrutiny. 
   While these assumptions can seldom be proven absolutely hard, their resilience under decades of analysis anchors the broader trust in cryptographic security.

</section>


  
  </div>

</main>
</div>

)}
      </div>
    </div>

    <footer className="text-center text-xs text-muted-foreground py-6 border-t border-border bg-white dark:bg-[#0f172a] space-y-1">
  <p>© {new Date().getFullYear()} Simran Tinani. All rights reserved.</p>
 <p className="mt-1 text-[9px] text-muted-foreground">
  All content and code are proprietary and may not be reused or redistributed without explicit permission.
</p>


</footer>

    </div>
    
  );

}



export default App;
