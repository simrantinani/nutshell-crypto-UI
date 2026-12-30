import React, { useState, useEffect } from "react";
import { Sun, Moon, FolderTree, ChevronRight } from "lucide-react";
import { searchTopics, resolveTopic } from "./topicSearch.js";
import AutoTreeDOM from "./components/AutoTreeDOM";
import Standards from "./components/Standards";
import { filterReferences } from "./references.js";
import CheatSheet from "./components/CheatSheet";
import { KeyManagementEntropy, SideChannelProtections, AdversarialCapabilities,TestingTools, VerificationTools, primitives,GroupParametersTree, SecurityGoalsAndProperties, HardnessAssumptions, FormalSecurityModels, asymmetric, KeyExchange, signatures, MathematicalStructures, BlockCiphers, modes,StreamCiphers, AEAD, PaddingSchemes, Protocols, Libraries, EncodingFormats, DesignTrustModels, ProofModelsAndTechniques} from "./mindMaps";

// Sidebar component
function Sidebar({ maps, onReferences, onTopic }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const query = searchQuery.trim();
  const results = searchTopics(query);
  const [limit, setLimit] = useState(12);
  const selectTopic = topic => {
    setMenuOpen(false);
    if (window.location.hash !== topic.href) window.history.pushState(null, "", topic.href);
    onTopic({ ...topic });
  };
  const referencesMatch = searchQuery.trim() && filterReferences(searchQuery).length > 0;
  const showReferences = () => {
    setMenuOpen(false);
    onReferences(referencesMatch ? searchQuery.trim() : "");
    document.getElementById("standards")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter") {
      const query = searchQuery.trim().toLowerCase();
      if (!query) return;

      if (referencesMatch && /^(?:fips|rfc|sp|iso|nist|etsi|bsi)\b/i.test(query)) {
        showReferences();
        return;
      }
      if (results.length) {
        selectTopic(results[0]);
        return;
      }
      if (referencesMatch && filteredMaps.every(section => section.id === "standards")) {
        showReferences();
        return;
      }

      // Search and highlight
      const walker = document.createTreeWalker(
        document.querySelector("main"),
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: (node) =>
            !node.parentElement.closest("#standards, style, script") && node.nodeValue.toLowerCase().includes(query)
              ? NodeFilter.FILTER_ACCEPT
              : NodeFilter.FILTER_SKIP,
        }
      );

      const match = walker.nextNode();
      if (match) {
        setMenuOpen(false);
        const index = match.nodeValue.toLowerCase().indexOf(query);
        // Select the match without replacing text nodes owned by React.
        const range = document.createRange();
        range.setStart(match, index);
        range.setEnd(match, index + query.length);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        match.parentElement.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  const filteredMaps = maps
    .map((section) => {
      const matchedChildren = section.children?.filter((child) =>
        child.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      const matchesSection = (section.id === "standards" && referencesMatch) || section.name.toLowerCase().includes(searchQuery.toLowerCase());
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
    <aside onKeyDown={event => { if (event.key === "Escape") setMenuOpen(false); }}
      className="sticky top-0 z-40 w-full shrink-0 lg:h-screen lg:w-72 flex flex-col bg-gradient-to-b from-[#f8fbff] to-[#e2e8f0] dark:from-[#0f172a] dark:to-[#1e293b] border-r border-border shadow-lg backdrop-blur-md">
      <button type="button" className="flex items-center gap-2 px-4 py-3 font-semibold lg:hidden"
        aria-controls="topics-menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <FolderTree size={18} aria-hidden="true" />{menuOpen ? "Close topics" : "Browse topics"}
      </button>
      <div id="topics-menu" className={`${menuOpen ? "flex" : "hidden"} absolute top-full w-full max-h-[75dvh] flex-col bg-white shadow-lg dark:bg-slate-900 lg:static lg:flex lg:min-h-0 lg:max-h-none lg:flex-1 lg:bg-transparent lg:shadow-none lg:dark:bg-transparent`}>
      <div className="px-4 py-2">
        <input aria-label="Search topics"
          type="search"
          placeholder="Search topics..."
          value={searchQuery}
          onChange={(e) => { setLimit(12); setSearchQuery(e.target.value); }}
          onKeyDown={handleSearchKeyDown}
  className="mb-1 w-full px-3 py-2 rounded-md border border-muted shadow-sm bg-white dark:bg-gray-800 text-sm text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition duration-200"
       />
      </div>

      <nav onClick={() => setMenuOpen(false)} className="min-h-0 overflow-y-auto lg:flex-1 px-2 py-0 space-y-0">
        {query && (
          <div className="px-2 pb-2">
            <p role="status" className="mb-1 text-xs font-semibold">
              {results.length} map {results.length === 1 ? "match" : "matches"}
            </p>
            {results.slice(0, limit).map(topic => (
              <a key={topic.href} href={topic.href}
                className="block rounded-lg px-2 py-2 text-sm hover:bg-violet-100 focus-visible:ring-2 dark:hover:bg-slate-800"
                onClick={event => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  selectTopic(topic);
                }}>
                <span className="block font-semibold">{topic.title}</span>
                <span className="block text-xs text-slate-600 dark:text-slate-300">{topic.trail || "Map overview"}</span>
              </a>
            ))}
            {results.length > limit && (
              <button type="button" className="p-2 text-sm underline" onClick={() => setLimit(limit + 12)}>
                Show more matches
              </button>
            )}
            {!results.length && !filteredMaps.length && <p className="text-sm">Press Enter to search the guide text.</p>}
          </div>
        )}
        {filteredMaps.map((m) => (
          <div key={m.id}>
            <button
              onClick={m.id === "standards" ? showReferences : () =>
                document.getElementById(m.id)?.scrollIntoView({ behavior: "smooth" })
              }
              className="group w-full flex items-center gap-3 px-3 py-2 text-sm font-semibold text-node-text dark:text-white"
            >
              <FolderTree size={18} className="shrink-0" />
              <span>{m.id === "standards" && referencesMatch ? "Search references" : m.name}</span>
            </button>

            {m.children?.map((child) => (
              <button
                key={child.id}
                onClick={() =>
                  document.getElementById(child.id)?.scrollIntoView({ behavior: "smooth" })
                }
                className="pl-9 w-full flex items-center text-sm pr-3 py-1 text-muted-foreground hover:text-primary dark:hover:text-white"
              >
                <ChevronRight size={14} className="mr-2" />
                {child.name}
              </button>
            ))}
          </div>
        ))}
      </nav>
      </div>
    </aside>
  );
}




function App() {
  const [destination, setDestination] = useState(() => resolveTopic(window.location.hash));
  useEffect(() => {
    const restore = () => setDestination(resolveTopic(window.location.hash));
    window.addEventListener("hashchange", restore);
    return () => window.removeEventListener("hashchange", restore);
  }, []);

  const [referenceQuery, setReferenceQuery] = useState("");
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
    id: "building-blocks",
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
    id: "algorithms",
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
      { id: "deployment", name: "Deployment Architectures" },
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
      { id: "trust-assumptions", name: "Trust Assumptions" },
      { id: "FormalSecurityModels", name: "Formal Security Models" },
      { id: "ProofModelsAndTechniques", name: "Proof Techniques" },
      { id: "HardnessAssumptions", name: "Hardness Assumptions" },
    ],
  },
  { id: "standards", name: "Standards & References", children: [] },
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
    <div className="relative z-10 flex flex-1 flex-col lg:flex-row">
      {/* Sidebar */}
      <Sidebar onTopic={setDestination} maps={maps} onReferences={setReferenceQuery} />

      {/* Main */}
      <div className="min-w-0 flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="relative w-full h-[250px]">
  {/* Banner content */}

 <div className="relative w-full h-[250px]">
  <img
    src="/data/img6.png"
    alt=""
    className="absolute inset-0 w-full h-full object-cover object-center z-0"
  />
  <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/80 to-[#1e293b]/50 z-10" />
<div className="relative z-20 px-4 sm:px-8 py-8 sm:py-12 flex justify-between items-start">
        {/* Title + Subtitle container */}
      <div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-heading drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]">
          Cryptography in a Nutshell
        </h1>
        <p className="text-base sm:text-xl text-white font-medium font-heading mt-5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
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


    <div className="flex-1 flex justify-start">
<main className="relative min-w-0 [overflow-wrap:anywhere] w-full max-w-6xl py-10 lg:py-12 px-4 sm:px-8 lg:px-12 space-y-12 bg-transparent dark:bg-[#0f172a]">

  {/* Tiled background image as a separate layer */}
  {/* Main content sits above it */}
  <div className="relative z-10">
    {/* All your content starts here */}

  {/* Intro */}
  <section className="mb-10">
    <h2 className="text-3xl font-bold mb-2">Introduction</h2>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
What happens when you open a train ticket in your browser? Follow the ticket from a security goal to a protected connection, or explore the maps below. Select an underlined topic to open its cheat sheet.
    </p>
    <div className="flex flex-wrap gap-3">
      <button type="button" className="rounded-lg bg-violet-700 px-4 py-3 font-semibold text-white hover:bg-violet-800"
        onClick={() => setCheatSheetNode({ id: "protection" })}>
        From a train ticket to TLS · 5 steps
      </button>
      <button type="button" className="rounded-lg border border-violet-500 px-4 py-3 font-semibold hover:underline"
        onClick={() => setCheatSheetNode({ id: "sha256" })}>
        SHA-256, HMAC and HKDF · 3 steps
      </button>
    </div>
  </section>
<div className="h-px bg-border my-12" />

<section id="goals-threats" className="mb-12 scroll-mt-24 mb-12">

  <h2 className="text-2xl font-bold mb-4">Security Goals and Threats</h2>

  <p className="mb-4 text-base text-gray-700 dark:text-gray-300">
Start with the data, the people who should have access and the events the system must detect. A railway wants passengers to read their own tickets, spot changes to a booking and know that they are talking to the real ticket service.
  </p>
  {/* Security Goals */}
<div id="SecurityGoalsAndProperties">
  <AutoTreeDOM destination={destination}
    raw={SecurityGoalsAndProperties}
    openCheatSheet={setCheatSheetNode}
  />
</div>

  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
    <strong>Confidentiality</strong> keeps the ticket details private in transit. Someone watching the network may still see when data moves and roughly how much is sent.
  </p>
  <p className="mb-4">
    <strong>Integrity</strong> lets the receiver detect an unauthorized change to the departure time. If the railway issued the wrong time in the first place, the message can pass every cryptographic check and still be wrong.
  </p>
  <p className="mb-4">
    <strong>Authentication</strong> addresses who is on the other end. When a browser authenticates the server for the requested domain, the railway still needs to check whether the signed-in passenger may view that booking. That decision is <strong>authorization</strong>.
  </p>
  <p className="mb-6">
    Formal definitions make these goals precise. IND-CPA concerns the confidentiality of encrypted messages, while EUF-CMA concerns the authenticity of new signed or tagged messages. A scheme can meet one goal without meeting the other.
  </p>
  {/* Adversarial Capabilities */}
<div id="AdversarialCapabilities">
  <AutoTreeDOM destination={destination} raw={AdversarialCapabilities} openCheatSheet={setCheatSheetNode} />
</div>


  <p className="mt-2 text-base text-gray-700 dark:text-gray-300">
    A <strong>passive observer</strong> can watch traffic. An <strong>active participant</strong> can also change, delay or replay messages. A ticket scanner may receive an authentic ticket twice. Detecting a second use requires a freshness or redemption check in addition to verifying authenticity.
  </p>
  <p className="mt-3">
    A threat model also names the trusted components. TLS protects the connection between endpoints. A compromised browser can still read the ticket once it has been decrypted. Keeping that risk separate makes it easier to see which part of the system needs protection.
  </p>
</section>

<div className="h-px bg-border my-12" />

  {/* Core building blocks */}
  <section id="building-blocks" className="mb-12">
    <h2 className="text-2xl font-bold mb-2">Core Building Blocks</h2>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">

  
    A primitive is a basic operation with a specific purpose. A hash function produces a digest. A message authentication code uses a shared secret to authenticate a message. A block cipher transforms one fixed-size block under a key.
    </p>
<div id="primitives">
  <AutoTreeDOM destination={destination} raw={primitives} openCheatSheet={setCheatSheetNode} />
</div>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">

      Compare AES with AES-GCM. AES transforms one 128-bit block at a time. GCM specifies how to use a block cipher to protect a message and authenticate associated data. AES-GCM accepts a message whose length is not a multiple of 16 bytes, so the application does not have to add block padding.
    </p>
<div id="GroupParametersTree">
  <AutoTreeDOM destination={destination} raw={GroupParametersTree} openCheatSheet={setCheatSheetNode} />
</div>
  <p className="mb-6">
    Parameters determine which version of an operation the participants use. For example, AES-128 and AES-256 have different key lengths but the same block size. In elliptic-curve protocols, a named group identifies the mathematical parameters that both parties use. Bit counts from different families measure different things.
  </p>
  </section>

<div className="h-px bg-border my-12" />


<section id="modes-schemes" className="mb-12">
  <h2 className="text-2xl font-bold mb-2">Modes and Support Mechanisms</h2>
  <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
  
    A ticket service needs to protect messages today and recover archived bookings years later. A mode of operation defines how to protect a message. Key management determines who can still open the archive and what happens when a key changes.
  </p>

  {/* Modes of Operation */}
<div id="modes">
  <AutoTreeDOM destination={destination} raw={modes} openCheatSheet={setCheatSheetNode} />
</div>
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
  
    <strong>CBC and CTR</strong> provide confidentiality. A protocol using either mode needs a separate way to check authenticity.
    <strong> GCM and CCM</strong> combine encryption and authentication. Each has rules for nonces, the values that distinguish separate encryptions under a key. A library or protocol should manage those rules consistently.
  </p>


  {/* Padding Schemes */}
<div id="PaddingSchemes">
  <AutoTreeDOM destination={destination} raw={PaddingSchemes} openCheatSheet={setCheatSheetNode} />
</div>
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">

    <strong>Does the message need padding?</strong> In a format using AES-CBC with PKCS#7 padding, a 14-byte message needs two bytes to fill the 16-byte block. Both bytes have the value 2. A 16-byte message gets a full block of padding so the receiver can always tell what to remove.
    AES-GCM accepts the original 14 bytes directly. RSA encryption and signature encodings serve different purposes and follow their own specifications.
  </p>


<div id="KeyManagementEntropy">
  <AutoTreeDOM destination={destination} raw={KeyManagementEntropy} openCheatSheet={setCheatSheetNode} />
</div>

  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
    An <strong>entropy source</strong> supplies unpredictable input. A deterministic random bit generator (DRBG) uses that input to seed its internal state and produces a stream of pseudorandom bits. Applications normally request keys from an operating system or cryptographic library.
  </p>
  <p className="mb-4">
    A data key protects an archive. A wrapping key protects the data key. Keeping their roles separate lets the service change how it protects keys without necessarily encrypting each archive again.
  </p>
  <button type="button" className="mb-4 rounded-lg border border-violet-500 px-4 py-3 font-semibold hover:underline"
    onClick={() => setCheatSheetNode({ id: "entropy_source" })}>
    A key’s life cycle · 4 steps
  </button>

     {/* Side Channel Protections */}
<div id="SideChannelProtections">
  <AutoTreeDOM destination={destination} raw={SideChannelProtections} openCheatSheet={setCheatSheetNode} />
</div>
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
    A security proof states which observations and interactions its model allows. A real implementation can reveal extra information through timing, memory access or power consumption.
    For instance, OpenSSL’s <a className="underline" href="https://docs.openssl.org/master/man3/CRYPTO_memcmp/">CRYPTO_memcmp</a> compares equal-length buffers in time independent of their contents. The running time can still depend on the length. This guarantee covers the comparison itself. The surrounding code needs its own review.
  </p>


</section>


<div className="h-px bg-border my-12" />



{/* Cryptographic Algorithms */}
<section id="algorithms" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Cryptographic Algorithms</h2>
  <p className="mb-6 text-base text-gray-700 dark:text-gray-300">



Cryptographic algorithms are the mechanisms that instantiate and operationalize abstract security notions like confidentiality and authenticity in real systems. They implement primitive operations like encryption, digital signing, and key agreement using  mathematical structures coming from number theory, algebra, and combinatorics. 
These algorithms fall broadly into symmetric and asymmetric classes, differing in key structure, efficiency, and threat resilience. 
Symmetric schemes assume that both parties share a secret key established out-of-band or through some secure prior arrangement.
Public-key systems can operate without a pre-shared secret. Parties still need a way to authenticate public keys.
These enable the establishment of shared keys for symmetric encryption, direct asymmetric encryption of messages, and verification of signatures without a priori access to shared secret material. The security rests on problems presumed hard to reverse, such as factoring or lattice decoding.
  </p>

  {/* Asymmetric Encryption / KEM */}
<div id="asymmetric">
  <button type="button" className="mb-4 font-medium underline"
    onClick={() => setCheatSheetNode({ id: "asymmetric-overview", name: "Asymmetric algorithms" })}>
    Compare encryption, key encapsulation and signatures
  </button>
  <AutoTreeDOM destination={destination} raw={asymmetric} openCheatSheet={setCheatSheetNode} />
</div>

  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
  
  Asymmetric encryption schemes use key pairs to enable secure communication between parties who have never interacted before. 
  These schemes rely on mathematically linked key pairs: a public key, distributed openly, and a private key, kept secret. 
  While anyone can encrypt messages using the public key, only the holder of the private key can decrypt them.
  
  Many systems use public-key cryptography to establish a shared secret, then derive symmetric keys to protect messages.
  In a key encapsulation mechanism (KEM), the sender uses the recipient’s public key to produce both a shared secret and a ciphertext.
  The recipient uses the matching private key and the ciphertext to recover that secret. ML-KEM is specified in FIPS 203.
  </p>

  {/* Key Exchange */}
<div id="KeyExchange">
  <AutoTreeDOM destination={destination} raw={KeyExchange} openCheatSheet={setCheatSheetNode} />
</div>

  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
  In an ephemeral Diffie–Hellman exchange, each party generates a fresh key pair, sends the public part and combines the other party’s public key with its own private key.
  Both parties derive the same secret. They still need a way to authenticate the exchange.
  TLS 1.3 can use certificates and signatures or a pre-shared key for authentication.
  RFC 10024 also defines TLS 1.3 groups that combine elliptic-curve Diffie–Hellman with ML-KEM.
  </p>

  {/* Signatures */}
<div id="signatures">
  <AutoTreeDOM destination={destination} raw={signatures} openCheatSheet={setCheatSheetNode} />
</div>
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
  
  A digital signature lets a verifier check a message against a public key. A software update, for example, can carry a signature that a device checks before installation.
  To identify the publisher, the device needs a trusted link between the publisher and the verification key.
  Examples include RSA-PSS and ECDSA. In 2024, NIST also standardized ML-DSA (FIPS 204) and SLH-DSA (FIPS 205).
  </p>

  {/* Block Ciphers */}
<div id="BlockCiphers">
  <AutoTreeDOM destination={destination} raw={BlockCiphers} openCheatSheet={setCheatSheetNode} />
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
  <AutoTreeDOM destination={destination} raw={StreamCiphers} openCheatSheet={setCheatSheetNode} />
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
  <AutoTreeDOM destination={destination} raw={AEAD} openCheatSheet={setCheatSheetNode} />
</div>

  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
    
    Authenticated encryption with associated data (AEAD) protects the message and verifies any associated data that must remain visible. For example, a TLS 1.3 record header travels in the clear, but the receiver checks it along with the encrypted content.
  </p>
  <p className="mt-3">
    Authenticated decryption returns the plaintext or reports failure. An application must only use the plaintext after successful verification. Replay protection is a separate protocol responsibility.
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
  <AutoTreeDOM destination={destination} raw={Protocols} openCheatSheet={setCheatSheetNode} />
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
  <AutoTreeDOM destination={destination} raw={EncodingFormats} openCheatSheet={setCheatSheetNode} />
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
  <AutoTreeDOM destination={destination} raw={DesignTrustModels} openCheatSheet={setCheatSheetNode} />
</div>
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
  Trust models govern how entities in a system establish and evaluate the authenticity of cryptographic credentials. 
  They define the assumptions and structures under which a participant decides to accept a public key, a certificate, or an attestation as valid. 
  In centralized settings, this often takes the form of certificate hierarchies rooted in trusted authorities, such as in X.509-based PKI.
   Alternative models include web-of-trust systems, in which trust is decentralized and transitive, and out-of-band verification schemes tailored for peer-to-peer applications. 
  The choice of trust model reflects a system’s threat assumptions, administrative control, and usability requirements, shaping how identity, authorization, and revocation are managed across its lifecycle. 
  </p>

  <h3 id="deployment" className="mt-8 text-xl font-semibold">Deployment architectures</h3>
  <p className="mt-4 text-base text-gray-700 dark:text-gray-300">
    Deployment architectures give physical and procedural form to the abstract assumptions codified in trust models. 
    They define where keys are generated and stored, how cryptographic operations are distributed across clients, servers, and hardware modules, and what trust boundaries are enforced at runtime. 
    In centralized architectures, such as those based on public key infrastructures (PKIs), trust is anchored in a small number of well-known authorities that issue and revoke certificates.
    Federated architectures, which are used in systems like SAML or OpenID Connect, distribute trust across domains, allowing each organization or service provider to manage its own users and credentials while relying on shared protocols for interoperability.
    In hardware-rooted architectures, cryptographic keys are stored and used within secure hardware, such as Trusted Platform Modules (TPMs), secure elements, or Hardware Security Modules (HSMs).
Decentralized systems like blockchains replace centralized roots of trust with consensus among distributed nodes, while systems like Key Transparency, Certificate Transparency, and Rekor introduce public logs that allow clients to verify key bindings and detect equivocation.
</p>
</section>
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
  <AutoTreeDOM destination={destination} raw={Libraries} openCheatSheet={setCheatSheetNode} />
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
  <AutoTreeDOM destination={destination} raw={VerificationTools} openCheatSheet={setCheatSheetNode} />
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
  <AutoTreeDOM destination={destination} raw={TestingTools} openCheatSheet={setCheatSheetNode} />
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
  <AutoTreeDOM destination={destination} raw={MathematicalStructures} openCheatSheet={setCheatSheetNode} />
</div>

    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
At the core lie the mathematical structures that give shape to cryptographic operations. Finite fields, elliptic curves, cyclic groups, lattices, and error-correcting codes constitute the algebraic environments within which keys, operations, and security properties are defined. 
These structures govern both the efficiency and security of a system. 
For example, the group structure of elliptic curves underpins the hardness of the discrete logarithm problem in ECC, while lattices support emerging post-quantum constructions through problems like Learning With Errors (LWE).  </p>
    <h3 id="trust-assumptions" className="mb-2 text-xl font-semibold">Trust assumptions</h3>
    <a className="inline-block mb-3 underline" href="#DesignTrustModels">Review the design and trust models map</a>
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
  <AutoTreeDOM destination={destination} raw={FormalSecurityModels} openCheatSheet={setCheatSheetNode} />
</div>

      <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
To evaluate the security of a construction, cryptography employs formal models that describe both the capabilities of an adversary and the desired security guarantees of a scheme.
 These models articulate notions such as indistinguishability under chosen-plaintext attack (IND-CPA), unforgeability under chosen-message attack (UF-CMA), and forward secrecy. 
 Security definitions are typically framed using game-based approaches or simulation-based frameworks such as Universal Composability (UC), which ensure that a construction behaves indistinguishably from an ideal functionality under a specified threat model.    </p>  
<div id="ProofModelsAndTechniques">
  <AutoTreeDOM destination={destination} raw={ProofModelsAndTechniques} openCheatSheet={setCheatSheetNode} />
</div>
        <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
 
     Security proofs within these models take the form of reductions: arguments showing that if an adversary could break the cryptographic scheme, then they could also solve a known hard problem. 
     These proofs may be tight (quantifying a direct relationship between adversarial advantage and problem hardness) or asymptotic (bounding adversarial success in probabilistic terms). 
     Proofs also vary by model strength: standard model proofs avoid idealizations, while random oracle model proofs assume ideal hash functions to simplify analysis. </p>  
<div id="HardnessAssumptions">
  <AutoTreeDOM destination={destination} raw={HardnessAssumptions} openCheatSheet={setCheatSheetNode} />
</div>
Security reductions ultimately rest on computational hardness assumptions—beliefs that specific mathematical problems cannot be efficiently solved. 
Classic assumptions include integer factorization, discrete logarithms, and elliptic curve discrete logarithms. 
Post-quantum candidates rely on problems like LWE, Ring-LWE, and code-based decoding.
   The cryptographic community continually evaluates these assumptions based on algorithmic advances and empirical scrutiny. 
   While these assumptions can seldom be proven absolutely hard, their resilience under decades of analysis anchors the broader trust in cryptographic security.

</section>

<Standards query={referenceQuery} onQuery={setReferenceQuery} />
  </div>

</main>
</div>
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
