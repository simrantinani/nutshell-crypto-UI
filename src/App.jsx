import Knot from "./components/Knot";
import TopicBadge from "./components/TopicBadge";
import React, { useState, useEffect } from "react";
import { Sun, Moon, ChevronRight, Layers, Menu, X, Search, BookOpen, ArrowRight,
  House, Route, ShieldCheck, Blocks, SlidersHorizontal, Binary, Network,
  Handshake, Wrench, Cpu, BookMarked, Library } from "lucide-react";
import { searchTopics, resolveTopic } from "./topicSearch.js";
import AutoTreeDOM from "./components/AutoTreeDOM";
import ClaimCheck from "./components/ClaimCheck";
import LibraryPicker from "./components/LibraryPicker";
import DeploymentComparison from "./components/DeploymentComparison";
import PemLabels from "./components/PemLabels";
import { findTerms } from "./reader.js";
import Glossary from "./components/Glossary";
import ReadingRoutes from "./components/ReadingRoutes";
import Standards from "./components/Standards";
import { filterReferences } from "./references.js";
import CheatSheet from "./components/CheatSheet";
import { KeyManagementEntropy, SideChannelProtections, AdversarialCapabilities,TestingTools, VerificationTools, primitives,GroupParametersTree, SecurityGoalsAndProperties, HardnessAssumptions, FormalSecurityModels, asymmetric, KeyExchange, signatures, MathematicalStructures, BlockCiphers, modes,StreamCiphers, AEAD, PaddingSchemes, Protocols, Libraries, EncodingFormats, DesignTrustModels, DeploymentArchitectures, ProofModelsAndTechniques} from "./mindMaps";

const icons = {
  overview: House, introduction: BookOpen, "reading-routes": Route, glossary: BookMarked, standards: Library,
  "goals-threats": ShieldCheck, "building-blocks": Blocks, "modes-schemes": SlidersHorizontal,
  algorithms: Binary, protocols: Network, trust: Handshake, libraries: Wrench, "under-the-hood": Cpu,
};

function Sidebar({ maps, onReferences, onTopic, onGlossary, darkMode, toggleTheme }) {
  const [opened, setOpened] = useState({});
  const [active, setActive] = useState("overview");
  const search = React.useRef(null);
  const toggle = React.useRef(null);

  function focusSearch() {
    setMenuOpen(Boolean(toggle.current.offsetWidth));
    requestAnimationFrame(() => search.current?.select());
  }

  useEffect(() => {
    const shortcut = event => {
      if (event.key !== "/" || event.ctrlKey || event.altKey || event.metaKey ||
          event.target.closest("input, textarea, select, [contenteditable]") || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      focusSearch();
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  useEffect(() => {
    const sections = maps.map(item => document.getElementById(item.id)).filter(Boolean);
    function track() {
      let top = -Infinity;
      let current = "overview";
      for (const section of sections) {
        const y = section.getBoundingClientRect().top;
        if (y <= 110 && y > top) {
          top = y;
          current = section.id;
        }
      }
      setActive(current);
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, [maps]);

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const query = searchQuery.trim();
  const results = searchTopics(query);
  const definitions = query ? findTerms(query) : [];
  function showGlossary() {
    setMenuOpen(false);
    onGlossary(definitions.length ? query : "");
    document.getElementById("glossary")?.scrollIntoView({ behavior: "smooth" });
  }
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
      if (definitions.length || query === "glossary") {
        showGlossary();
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

  function jump(id) {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView();
  }

  return (
    <aside onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false); }} className="guide-nav sticky top-0 z-40 w-full shrink-0 flex flex-col lg:h-screen lg:w-72"
      onKeyDown={event => {
        if (event.key !== "Escape") return;
        setSearchQuery("");
        setMenuOpen(false);
        if (toggle.current.offsetWidth) toggle.current.focus();
      }}>
      <div className="flex items-center gap-1 px-4 h-14 lg:h-20 lg:px-6">
        <button className="brand mr-auto" onClick={() => jump("overview")}>
          <Layers size={30} strokeWidth={2.5}/> Nutshell
        </button>
        <button aria-label="Open search" className="lg:hidden p-2" onClick={focusSearch}><Search size={21}/></button>
        <button aria-label="Toggle dark mode" aria-pressed={darkMode} onClick={toggleTheme} className="theme-switch">
          {darkMode ? <Sun size={20}/> : <Moon size={20}/>}
          <span className="hidden lg:block">{darkMode ? "Light mode" : "Dark mode"}</span>
        </button>
        <button ref={toggle} className="lg:hidden p-2" aria-label={menuOpen ? "Close topics" : "Browse topics"}
          aria-controls="topics-menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X/> : <Menu/>}
        </button>
      </div>
      {menuOpen && <div aria-hidden="true" className="fixed inset-0 top-14 bg-slate-950/30 lg:hidden" onClick={() => setMenuOpen(false)}/>}
      <div id="topics-menu" className={`${menuOpen ? "flex" : "hidden"} absolute top-full w-full max-h-[80dvh] flex-col lg:static lg:flex lg:min-h-0 lg:max-h-none lg:flex-1 lg:pb-16`}>
        <label className="topic-search">
          <Search size={18}/>
          <input aria-label="Search topics" type="search" ref={search} placeholder="Search topics"
            value={searchQuery} onChange={event => {
              setLimit(12);
              setSearchQuery(event.target.value);
              event.target.closest("aside").querySelector("nav").scrollTop = 0;
            }} onKeyDown={handleSearchKeyDown}/>
          {!searchQuery && <kbd className="hidden lg:block">/</kbd>}
        </label>
      <nav aria-label="Guide topics" className="min-h-0 overflow-y-auto overscroll-contain lg:flex-1 px-4 pb-4">
        {query && (
          <div className="px-2 pb-2">
            <p role="status" className="mb-1 text-xs font-semibold">
              {results.length} map {results.length === 1 ? "match" : "matches"}
            </p>
            {definitions.length > 0 && (
              <button type="button" className="mb-1 px-2 py-2 text-left text-sm font-semibold underline" onClick={showGlossary}>
                Glossary · {definitions[0].name}{definitions.length > 1 ? " and more" : ""}
              </button>
            )}
            {results.slice(0, limit).map(topic => (
              <a key={topic.href} href={topic.href}
                className="block rounded-lg px-2 py-2 text-sm hover:bg-violet-100 focus-visible:ring-2 dark:hover:bg-slate-800"
                onClick={event => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  selectTopic(topic);
                }}>
                <span className="block font-semibold"><span>{topic.title}</span><TopicBadge node={topic.node} /></span>
                <span className="block text-xs text-slate-600 dark:text-slate-300">{topic.trail || "Map overview"}</span>
              </a>
            ))}
            {results.length > limit && (
              <button type="button" className="p-2 text-sm underline" onClick={() => setLimit(limit + 12)}>
                Show more matches
              </button>
            )}
            {!results.length && !definitions.length && !filteredMaps.length && <p className="text-sm">Press Enter to search the guide text.</p>}
          </div>
        )}
        {filteredMaps.map(m => {
          const Icon = icons[m.id];
          const expanded = Boolean(query || opened[m.id]);
          const group = {overview: "Guide", "goals-threats": "Chapters", glossary: "Reference"}[m.id];
          return (
            <div key={m.id}>
              {!query && group && <h2 className="nav-group">{group}</h2>}
              <div className="nav-row" data-active={active === m.id}>
                <button aria-current={active === m.id ? "location" : undefined}
                  onClick={m.id === "standards" ? showReferences : m.id === "glossary" ? showGlossary : () => jump(m.id)}>
                  <Icon size={18} className="shrink-0"/>
                  {m.id === "standards" && referencesMatch ? "Search references" : m.name}
                </button>
                {!query && m.children.length > 0 &&
                  <button aria-expanded={expanded} aria-label={m.name + " topics"}
                    onClick={() => setOpened({...opened, [m.id]: !expanded})}>
                    <ChevronRight size={16} className={expanded ? "rotate-90" : ""}/>
                  </button>}
              </div>
              {expanded && m.children.map(child =>
                <button key={child.id} onClick={() => jump(child.id)} className="nav-child">{child.name}</button>)}
            </div>
          );
        })}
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

  const [glossaryQuery, setGlossaryQuery] = useState("");
  const [referenceQuery, setReferenceQuery] = useState("");
  const [darkMode, setDarkMode] = useState(() => {
    try { return localStorage.getItem("nutshell.theme") === "dark"; }
    catch { return false; }
  });
  function toggleTheme() {
    setDarkMode(!darkMode);
    try { localStorage.setItem("nutshell.theme", darkMode ? "light" : "dark"); }
    catch { /* Browsing without storage still supports switching themes. */ }
  }
  const [cheatSheetNode, setCheatSheetNode] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

const maps = [
  { id: "overview", name: "Overview", children: [] },
  { id: "reading-routes", name: "Reading Routes", children: [] },
  { id: "introduction", name: "Introduction", children: [] },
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
      { id: "SideChannelProtections", name: "Side Channels and Fault Detection" },
    ],
  },
  {
    id: "algorithms",
    name: "Algorithms",
    children: [
      { id: "asymmetric", name: "Asymmetric Encryption & KEMs" },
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
      { id: "pem-labels", name: "PEM File Labels" },
    ],
  },
  {
    id: "trust",
    name: "Trust Models",
    children: [
      { id: "DesignTrustModels", name: "Design & Trust Models" },
      { id: "deployment", name: "Deployment Architectures" },
      { id: "compare-deployments", name: "Compare Ticket Signers" },
    ],
  },
  {
    id: "libraries",
    name: "Libraries and Tools",
    children: [
      { id: "library-picker", name: "Choose by Task" },
      { id: "Libraries", name: "Cryptographic Libraries" },
      { id: "VerificationTools", name: "Formal Verification Tools" },
      { id: "TestingTools", name: "Testing Tools" },
    ],
  },
  {
    id: "under-the-hood",
    name: "Under the Hood",
    children: [
      { id: "trust-assumptions", name: "Trust Assumptions" },
      { id: "FormalSecurityModels", name: "Formal Security Models" },
      { id: "claim-check", name: "Check Your Understanding" },
      { id: "ProofModelsAndTechniques", name: "Proof Techniques" },
      { id: "MathematicalStructures", name: "Mathematical Structures" },
      { id: "HardnessAssumptions", name: "Hardness Assumptions" },
    ],
  },
  { id: "glossary", name: "Glossary", children: [] },
  { id: "standards", name: "Standards & References", children: [] },
];


  return (
<div className="flex flex-col min-h-screen font-sans text-node-text dark:text-white bg-transparent dark:bg-[#0f172a]">
    <div className="relative z-10 flex flex-1 flex-col lg:flex-row">
      {/* Sidebar */}
      <Sidebar darkMode={darkMode} toggleTheme={toggleTheme} onGlossary={setGlossaryQuery} onTopic={setDestination} maps={maps} onReferences={setReferenceQuery} />

      {/* Main */}
      <div className="min-w-0 flex-1 flex flex-col">
        {cheatSheetNode && <CheatSheet node={cheatSheetNode} onBack={() => setCheatSheetNode(null)} />}
        <div className="flex-1 flex justify-center">
<main className="guide min-w-0 [overflow-wrap:anywhere] w-full max-w-6xl py-4 lg:py-8 px-4 sm:px-8 lg:px-10">
  <div className="relative z-10">
    <header id="overview" className="cover">
      <Knot/>
      <div className="relative z-10">
        <div className="eyebrow"><BookOpen size={17}/> Interactive guide</div>
        <h1>Cryptography <br/><span>in a Nutshell</span></h1>
        <p>Digestible Cryptography <span className="block sm:inline">+ Go-To Cheat Sheets</span></p>
        <a href="#introduction">Start reading <ArrowRight size={17}/></a>
      </div>
    </header>
    <div id="reading-routes" className="scroll-mt-4">
      <ReadingRoutes openLesson={setCheatSheetNode} />
    </div>
  <section id="introduction" className="mb-10 scroll-mt-6">
    <h2 className="text-3xl font-bold mb-2">Introduction</h2>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
      Cryptography is a structured discipline built from layered abstractions, each serving distinct roles in securing information. It draws on mathematics, computer science, and engineering to define, implement, and verify mechanisms that uphold specific security guarantees under defined threat models.
    </p>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
      This guide presents a systematic framework for navigating the field. It organizes cryptographic concepts by functional category and abstraction level, from foundational goals and adversarial models to deployed protocols and implementation tools. The aim is to clarify the relationships between components, expose the assumptions underpinning each layer, and highlight the critical decisions required to apply cryptography securely and correctly in practice.
    </p>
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
    A <a className="underline" href="#topic/AdversarialCapabilities/eavesdropper">passive observer</a> can watch traffic. An <a className="underline" href="#topic/AdversarialCapabilities/mitm">active on-path participant</a> can also change, delay or replay messages. A ticket scanner may receive an authentic ticket twice. Detecting a second use requires a freshness or redemption check in addition to verifying authenticity.
  </p>
  <p className="mt-3">
    Now follow the ticket to the gate. Once the scanner decrypts the record, what happens to the passenger’s name? An <a className="underline" href="#topic/AdversarialCapabilities/state_recovery">endpoint snapshot</a> might include it in memory. If the scanner also writes the name to a log, a copy can remain long after the passenger leaves.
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
    <p className="mb-6">
      <strong>How can an auction check a sealed bid?</strong> Suppose bids must be whole numbers from 0 to 255. A bidder chooses 42 and sends a <a className="underline" href="#topic/primitives/pedersen">Pedersen commitment</a> to that amount.
      A <a className="underline" href="#topic/primitives/bulletproofs">range proof</a> lets the auction check the limit while the amount stays hidden. When bidding closes, the bidder reveals 42 and the original randomness so everyone can check the opening.
    </p>
<div id="GroupParametersTree">
  <AutoTreeDOM destination={destination} raw={GroupParametersTree} openCheatSheet={setCheatSheetNode} />
</div>
  <p className="mb-6">
    Parameters determine which version of an operation the participants use. For example, AES-128 and AES-256 have different key lengths but the same block size. In elliptic-curve protocols, a named group identifies the mathematical parameters that both parties use. A group number only has meaning within its protocol. Compare <a className="underline" href="#topic/GroupParametersTree/modp2048">IKE group 14</a> with <a className="underline" href="#topic/GroupParametersTree/ffdhe2048">TLS ffdhe2048</a>. Both use 2048-bit primes, but the primes differ.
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
    For instance, OpenSSL’s <a className="underline" href="https://docs.openssl.org/3.6/man3/CRYPTO_memcmp/">CRYPTO_memcmp</a> compares equal-length buffers in time independent of their contents. The running time can still depend on the length. This guarantee covers the comparison itself. The surrounding code needs its own review.
  </p>


</section>


<div className="h-px bg-border my-12" />



{/* Cryptographic Algorithms */}
<section id="algorithms" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Cryptographic Algorithms</h2>
  <p className="mb-4">
    A browser opening the ticket service needs to establish shared keys, authenticate the server and protect each message. Each job uses a different part of the protocol. Start with the job, then look up the algorithm.
  </p>
  <p className="mb-5 text-sm text-slate-600 dark:text-slate-300">
    The maps include historical designs and research proposals. An entry without a warning has no implied approval for deployment.
  </p>
  <button type="button" className="mb-5 rounded-lg bg-violet-700 px-4 py-3 font-semibold text-white hover:bg-violet-800"
    onClick={() => setCheatSheetNode({ id: "x25519" })}>
    Public keys in a TLS handshake · 4 steps
  </button>

    {/* Asymmetric Encryption / KEM */}
<div id="asymmetric">
  <button type="button" className="mb-4 font-medium underline"
    onClick={() => setCheatSheetNode({ id: "asymmetric-overview", name: "Asymmetric algorithms" })}>
    Compare encryption, key encapsulation and signatures
  </button>
  <AutoTreeDOM destination={destination} raw={asymmetric} openCheatSheet={setCheatSheetNode} />
</div>

  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
  
    <strong>Public-key encryption</strong> lets a sender choose a message and encrypt it for the recipient. RSA-OAEP is one example. A <strong>key encapsulation mechanism</strong> (KEM) generates a shared secret together with a ciphertext. The recipient uses the corresponding private key to recover that secret. The protocol can then derive keys for encrypting longer messages.
  </p>
  <p className="mb-6">
    In <a className="underline" href="#topic/asymmetric/hpke">Hybrid Public Key Encryption (HPKE)</a>, a sender encapsulates a secret for the recipient and derives a symmetric key to encrypt and authenticate the message.
    Here “hybrid” refers to combining public-key and symmetric cryptography. In <a className="underline" href="#topic/KeyExchange/pq_tls">hybrid TLS key agreement</a>, it refers to combining a traditional exchange with a post-quantum KEM.
  </p>
  <p className="mb-6">
    FIPS 203 defines ML-KEM-512, ML-KEM-768 and ML-KEM-1024. Older material often refers to Kyber, the design from which ML-KEM was standardized. Check the exact specification when comparing implementations.
  </p>
    {/* Key Exchange */}
<div id="KeyExchange">
  <AutoTreeDOM destination={destination} raw={KeyExchange} openCheatSheet={setCheatSheetNode} />
</div>

  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
    In an ephemeral Diffie–Hellman exchange, both parties contribute fresh public values. Each uses its own private value and the other party’s public value to derive the shared secret. X25519 is one way to do this.
    The TLS 1.3 group <code>X25519MLKEM768</code> combines X25519 and ML-KEM-768. The handshake must also authenticate the peer.
  </p>
  <p className="mb-6">
    <strong>Who knows the password?</strong> In <a className="underline" href="#topic/KeyExchange/spake2">SPAKE2</a>, both parties share it.
    In <a className="underline" href="#topic/KeyExchange/spake2_plus">SPAKE2+</a>, the verifier holds a registration record instead.
    <a className="underline ml-1" href="#topic/KeyExchange/opaque">OPAQUE</a> also keeps the password hidden from the server during registration.
  </p>
    {/* Signatures */}
<div id="signatures">
  <AutoTreeDOM destination={destination} raw={signatures} openCheatSheet={setCheatSheetNode} />
</div>
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
  
    A <strong>digital signature</strong> lets a verifier check a message against a public key. In a certificate-based TLS handshake, the server signs a summary of the handshake with its signing key. The browser checks the signature and verifies that the certificate is valid for the requested domain.
  </p>
  <p className="mb-6">
    Ed25519 and X25519 have similar names but different jobs. Ed25519 signs messages. X25519 establishes shared secrets. Other signature families include RSA-PSS, ECDSA, ML-DSA and SLH-DSA.
  </p>
  <p className="mb-6">
    Suppose two of three maintainers must approve a release. With <a className="underline" href="#topic/primitives/shamir">Shamir’s secret sharing</a>, two maintainers could reconstruct a signing key.
    With <a className="underline" href="#topic/signatures/frost">FROST</a>, they can sign together while keeping their shares separate. A user downloading the release checks one signature with the group public key.
  </p>
    {/* Block Ciphers */}
<div id="BlockCiphers">
  <AutoTreeDOM destination={destination} raw={BlockCiphers} openCheatSheet={setCheatSheetNode} />
</div>
  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
    A <strong>block cipher</strong> transforms a fixed-size block under a secret key. AES always uses 16-byte blocks, whether its key is 128, 192 or 256 bits. A mode specifies how the cipher is used across a message.
  </p>
  <p className="mb-6">
    Read the second part of an algorithm name carefully. AES-CTR encrypts a byte stream, AES-GCM also authenticates the message and associated data, and XTS-AES is designed for storage confidentiality. The choice of mode changes the guarantees. The lightweight branch lists ciphers by name. Check the protocol before pairing a cipher with a mode.
  </p>
    {/* Stream Ciphers */}
<div id="StreamCiphers">
  <AutoTreeDOM destination={destination} raw={StreamCiphers} openCheatSheet={setCheatSheetNode} />
</div>

  <p className="mt-2 text-base text-gray-700 dark:text-gray-300">
    A <strong>stream cipher</strong> produces a keystream that is combined with the message. ChaCha20 generates it in 64-byte blocks and can process a final partial block without padding.
    In the IETF construction, each encryption under a given key needs a distinct 96-bit nonce.
  </p>
  <p className="mt-3 mb-6">
    ChaCha20 alone provides encryption. ChaCha20-Poly1305 adds authentication. That combined construction appears in the AEAD map alongside AES-GCM.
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
  <p className="mb-5">
    Your browser receives a certificate when it connects to the ticket service. A <strong>protocol</strong> tells the browser when to expect that certificate and what to check. An <strong>encoding</strong> tells it how to read the bytes.
  </p>
  <button type="button" className="mb-5 rounded-lg bg-violet-700 px-4 py-3 font-semibold text-white hover:bg-violet-800"
    onClick={() => setCheatSheetNode({ id: "x509" })}>
    From a certificate to a PEM file · 5 steps
  </button>

  <div id="Protocols">
    <AutoTreeDOM destination={destination} raw={Protocols} openCheatSheet={setCheatSheetNode} />
  </div>
  <h3 className="mt-3 text-xl font-bold">Who authenticates whom?</h3>
  <dl className="mt-4 space-y-4">
    <div>
      <dt className="font-semibold">Browsing the ticket site</dt>
      <dd>In a typical HTTPS connection, the browser checks the server’s certificate chain and matches the requested hostname against the identities in the certificate. HTTP/3 uses QUIC, which uses the TLS handshake but applies its own packet protection.</dd>
    </div>
    <div>
      <dt className="font-semibold">Opening a remote terminal</dt>
      <dd>SSH separates the server’s host key from the user’s login credentials. The client checks the host identity, then the server can authenticate the user with a separate public key.</dd>
    </div>
    <div>
      <dt className="font-semibold">Sharing a booking with a group</dt>
      <dd>Transport security protects the connection to a service. End-to-end messaging protects content between participants across that service. Signal describes how message keys evolve. Messaging Layer Security (MLS) also covers changes to group membership.</dd>
    </div>
    <div>
      <dt className="font-semibold">Signing in and granting access</dt>
      <dd>OpenID Connect lets the booking app check who signed in through an identity provider. OAuth 2.0 can let the app add a journey to a calendar. The app uses an ID token for the sign-in result and an access token for the calendar API.</dd>
    </div>
  </dl>

  <div id="EncodingFormats" className="mt-6">
    <AutoTreeDOM destination={destination} raw={EncodingFormats} openCheatSheet={setCheatSheetNode} />
  </div>
  <h3 className="mt-3 text-xl font-bold">One certificate, two representations</h3>
  <p className="mt-3">
    ASN.1 describes the fields in an X.509 certificate. DER gives those fields a binary representation. TLS 1.3 carries the DER bytes when it sends an X.509 certificate. A PEM file can hold the same bytes as Base64 text between labeled lines.
  </p>
  <PemLabels />
  <h3 className="mt-6 text-xl font-bold">Can someone read a signed token?</h3>
  <p className="mt-3">
    Yes. A JSON Web Token (JWT) carries claims. In a typical signed JWT, the header and payload use Base64url, so anyone holding the token can read them. A JWS signature protects integrity and authenticity. JWE adds encryption. Decoding the claims does not verify the issuer, intended audience or expiry.
  </p>
  <p className="mt-3">
    The distinction also applies to binary data. CBOR represents structured values as bytes. COSE defines ways to sign, authenticate or encrypt data using CBOR structures.
  </p>
</section>

<div className="h-px bg-border my-12" />


{/* Trust Models and Deployment Architectures*/}
<section id="trust" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Trust Models and Deployment Architectures</h2>

  <p className="mb-5">
    A gate scanner can check a ticket’s signature with a public key. But why should it trust that key? And who can ask the railway to sign a new ticket?
  </p>
  <button type="button" className="mb-5 rounded-lg bg-violet-700 px-4 py-3 font-semibold text-white hover:bg-violet-800"
    onClick={() => setCheatSheetNode({ id: "trust_anchor" })}>
    How a ticket gets signed · 4 steps
  </button>
  <p className="mb-4">
    A <strong>trust model</strong> explains whose claims you accept and under which conditions. For example, a university can confirm that a passenger is a student. The railway decides whether that student qualifies for a discount.
  </p>
  <div id="DesignTrustModels">
    <AutoTreeDOM destination={destination} raw={DesignTrustModels} openCheatSheet={setCheatSheetNode} />
  </div>

  <h3 id="deployment" className="mt-8 text-xl font-semibold">Deployment architectures</h3>
  <p className="my-4">
    A <strong>deployment architecture</strong> determines where keys live and which systems use them. A key management service (KMS) can control who requests signatures. It can also use a hardware security module (HSM) to protect the key. These choices can work together.
  </p>
  <div id="DeploymentArchitectures">
    <AutoTreeDOM destination={destination} raw={DeploymentArchitectures} openCheatSheet={setCheatSheetNode} />
  </div>
  <div id="compare-deployments">
    <DeploymentComparison />
  </div>
</section>
<div className="h-px bg-border my-12" />

{/* Libraries & Tools */}
<section id="libraries" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Libraries and Tools</h2>

  <p className="mb-5">
    A ticket service needs TLS to contact the payment provider, encryption to store private bookings and tests to check that software updates can still read yesterday’s records. Each job calls for a different interface.
  </p>
  <button type="button" className="rounded-lg bg-violet-700 px-4 py-3 font-semibold text-white hover:bg-violet-800"
    onClick={() => setCheatSheetNode({ id: "tink_record" })}>
    Protect a booking with Tink · 4 steps
  </button>
  <div id="library-picker">
    <LibraryPicker />
  </div>

  <h3 className="text-xl font-semibold">Choosing a library</h3>
  <p className="my-4">
    Check your platform, release support window and required file or message format. A library can be maintained while an older branch is already out of support.
    The map keeps <strong>Legacy</strong> entries for migration, labels prototypes as <strong>Research</strong> and flags specific limitations with <strong>Caution</strong>. Unmarked entries are examples. Check the project’s current advisories before deployment.
  </p>
  <div id="Libraries">
    <AutoTreeDOM destination={destination} raw={Libraries} openCheatSheet={setCheatSheetNode} />
  </div>

  <h3 className="mt-8 text-xl font-semibold">What does a proof cover?</h3>
  <p className="my-4">
    A proof can show that a routine satisfies a specification for every input covered by the model. Ask which version was verified, which assumptions the proof makes and whether the deployed application uses that routine in the same way.
  </p>
  <div id="VerificationTools">
    <AutoTreeDOM destination={destination} raw={VerificationTools} openCheatSheet={setCheatSheetNode} />
  </div>

  <h3 className="mt-8 text-xl font-semibold">What do tests cover?</h3>
  <p className="my-4">
    A test vector pairs an input with an expected result. Keep examples of both valid and rejected records. Before a library upgrade, also check that the new reader can open a sample booking written by the previous release.
  </p>
  <div id="TestingTools">
    <AutoTreeDOM destination={destination} raw={TestingTools} openCheatSheet={setCheatSheetNode} />
  </div>
</section>

<div className="h-px bg-border my-12" />

<section id="under-the-hood" className="mb-12 scroll-mt-24">
  <h2 className="text-2xl font-bold mb-4">Under the Hood: Assumptions and Proofs</h2>
  <p className="mb-5">
    A gate accepts an encrypted ticket record. Did the railway issue it? Is the passenger’s name private? Has anyone used the ticket before?
    A security proof answers a specific question. Start by identifying the claim, the assumptions and what the system still needs to check.
  </p>
  <button type="button" className="mb-5 rounded-lg bg-violet-700 px-4 py-3 font-semibold text-white hover:bg-violet-800"
    onClick={() => setCheatSheetNode({ id: "record_correctness" })}>
    Read a security claim · 4 steps
  </button>

  <h3 id="trust-assumptions" className="mb-2 text-xl font-semibold">Trust assumptions</h3>
  <p className="mb-3">
    Suppose the railway and all its gates share an authentication key. A valid tag gives evidence that someone with the key created the record.
    Every gate also holds that key, so the tag alone cannot identify the particular machine that issued it.
  </p>
  <a className="inline-block mb-5 underline" href="#DesignTrustModels">Review the trust models in Chapter 6</a>

  <h3 className="mb-2 text-xl font-semibold">What does the model promise?</h3>
  <p className="mb-4">
    A <strong>security definition</strong> states what information an observer receives, which actions are allowed and what counts as success.
    A game describes an experiment with a measurable outcome. A simulation compares what someone sees in the real protocol with what an ideal service would reveal.
  </p>
  <div id="FormalSecurityModels">
    <AutoTreeDOM destination={destination} raw={FormalSecurityModels} openCheatSheet={setCheatSheetNode} />
  </div>
  <div id="claim-check"><ClaimCheck /></div>

  <h3 className="mt-8 mb-2 text-xl font-semibold">How to read a proof</h3>
  <p className="mb-3">
    Look for the precise conclusion first. Then list the conditions it depends on. A proof about a correctly used encryption scheme leaves questions about key storage, software bugs and access policy to the implementation review.
  </p>
  <p className="mb-4">
    A <strong>concrete bound</strong> tracks quantities such as time and the number of messages. An <strong>asymptotic statement</strong> describes behavior as a parameter grows.
    <strong> Tightness</strong> asks a different question. How much does the proof lose when it relates one guarantee to another?
  </p>
  <div id="ProofModelsAndTechniques">
    <AutoTreeDOM destination={destination} raw={ProofModelsAndTechniques} openCheatSheet={setCheatSheetNode} />
  </div>

  <h3 className="mt-8 mb-2 text-xl font-semibold">Mathematical structures</h3>
  <p className="mb-4">
    A structure defines the objects and operations a scheme uses. For example, in the field of integers modulo 7, adding 5 and 4 gives 2.
    In the <a className="underline" href="#topic/MathematicalStructures/gf_2n">binary field used by AES</a>, adding the bytes 5 and 4 gives 1. The field determines which addition rule applies.
  </p>
  <div id="MathematicalStructures">
    <AutoTreeDOM destination={destination} raw={MathematicalStructures} openCheatSheet={setCheatSheetNode} />
  </div>

  <h3 className="mt-8 mb-2 text-xl font-semibold">Where assumptions enter</h3>
  <p className="mb-4">
    A <strong>problem</strong> says what you are given and what counts as an answer.
    A <strong>hardness assumption</strong> adds a claim about how often someone with specified resources can answer correctly when inputs are sampled in a particular way.
    A proof that relies on the assumption leaves that claim conditional.
  </p>
  <p className="mb-4">
    <strong>Try reading the question first.</strong> Given a list of ticket prices and a budget, can some selection add up to the budget exactly?
    That version of <a className="underline" href="#topic/HardnessAssumptions/subset_sum">subset sum</a> asks for yes or no. A search version asks which tickets to choose.
  </p>
  <p className="mb-4">
    The same distinction helps when reading a protocol paper. <a className="underline" href="#topic/HardnessAssumptions/cdh">CDH</a> asks for a value.
    <a className="underline ml-1" href="#topic/HardnessAssumptions/ddh">DDH</a> asks which distribution produced the input.
    For deployment guidance, check the applicable <a className="underline" href="#standards">standards and references</a>.
  </p>
  <div id="HardnessAssumptions">
    <AutoTreeDOM destination={destination} raw={HardnessAssumptions} openCheatSheet={setCheatSheetNode} />
  </div>
</section>

<div id="glossary" className="scroll-mt-16">
  <Glossary query={glossaryQuery} onQuery={setGlossaryQuery} openLesson={setCheatSheetNode} onTopic={setDestination} />
</div>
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
