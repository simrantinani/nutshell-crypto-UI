import { metadata as pqc } from "./pqc/metadata.js";
import useGuideRoute from "./useGuideRoute";
import { notePath } from "./sitePages.js";
import ReadingList from "./components/ReadingList";
import { useReadingList } from "./readingList.js";
import QuickSearch from "./components/QuickSearch";
import Comparison from "./components/Comparison";
import { PageHeader } from "./components/PageTools";
import { resolveNote, noteHref } from "./topicPages.js";
import TopicPage from "./components/TopicPage";
import Knot from "./components/Knot";
import TopicBadge from "./components/TopicBadge";
import React, { useState, useEffect } from "react";
import { Bookmark, ArrowLeftRight, FileText, Sun, Moon, ChevronRight, Layers, Menu, X, Search, BookOpen, ArrowRight,
  House, Route, ShieldCheck, Blocks, SlidersHorizontal, Binary, Network,
  Handshake, Wrench, Cpu, BookMarked, Library } from "lucide-react";
import * as topicTrees from "./mindMaps.js";
import { resolveTopic, searchTopics } from "./topicSearch.js";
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

const quickKey = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K";

const icons = {
  overview: House, introduction: BookOpen, "reading-routes": Route, glossary: BookMarked, standards: Library,
  "goals-threats": ShieldCheck, "building-blocks": Blocks, "modes-schemes": SlidersHorizontal,
  algorithms: Binary, protocols: Network, trust: Handshake, libraries: Wrench, "under-the-hood": Cpu,
};

function Sidebar({ openQuickSearch, textSize, maps, onReferences, onTopic, onGlossary, darkMode, toggleTheme }) {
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
      if (document.querySelector(".topic-page") || event.key !== "/" || event.ctrlKey || event.altKey || event.metaKey ||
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
  const [noTextMatch, setNoTextMatch] = useState(false);

  const query = searchQuery.trim();
  const results = searchTopics(query);
  const definitions = query ? findTerms(query) : [];
  function showGlossary() {
    onGlossary(definitions.length ? query : "");
    jump("glossary", true);
  }
  const [limit, setLimit] = useState(12);
  const selectTopic = topic => {
    setMenuOpen(false);
    if (window.location.hash !== topic.href) window.history.pushState(null, "", topic.href);
    onTopic({ ...topic });
  };
  const referencesMatch = searchQuery.trim() && filterReferences(searchQuery).length > 0;
  const showReferences = () => {
    onReferences(referencesMatch ? searchQuery.trim() : "");
    jump("standards", true);
  };

  function navigateResults(event) {
    if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
    const links = Array.from(event.currentTarget.querySelectorAll('a[href^="#topic/"]'));
    const index = links.indexOf(event.target);
    if (!links.length || (index < 0 && event.target !== search.current)) return;
    event.preventDefault();
    if (event.key === "ArrowUp" && index === 0) search.current.focus();
    else if (event.key === "ArrowUp") links[index < 0 ? links.length - 1 : index - 1].focus();
    else links[Math.min(index + 1, links.length - 1)].focus();
  }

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
            node.nodeValue.toLowerCase().includes(query) &&
            !node.parentElement.closest("#standards, style, script, dialog:not([open]), [hidden]") &&
            node.parentElement.getClientRects().length
              ? NodeFilter.FILTER_ACCEPT
              : NodeFilter.FILTER_SKIP,
        }
      );

      const match = walker.nextNode();
      setNoTextMatch(!match);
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
        match.parentElement.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "center" });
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

  function jump(id, animate = false) {
    const section = document.getElementById(id);
    if (!section) return;
    setMenuOpen(false);
    const heading = "h1,h2,h3,.map-title";
    const target = section.matches(heading) ? section : section.querySelector(heading) ?? section;
    if (!target.matches("button,[tabindex]")) {
      target.tabIndex = -1;
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
    }
    target.focus({ preventScroll: true });
    const smooth = animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: smooth ? "smooth" : "instant" });
  }

  return (
    <aside onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false); }} className="guide-nav sticky top-0 z-40 w-full shrink-0 flex flex-col lg:h-screen lg:w-72"
      onKeyDown={event => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        if (!toggle.current.offsetWidth) search.current.focus();
        setSearchQuery("");
        setMenuOpen(false);
        if (toggle.current.offsetWidth) toggle.current.focus();
      }}>
      <div className="flex items-center gap-1 px-4 h-14 lg:h-20 lg:px-6">
        <button className="brand mr-auto" title="Back to top" onClick={() => jump("overview")}>
          <Layers size={30} strokeWidth={2.5}/> Nutshell
        </button>
        {textSize}
        <button aria-label="Open search" className="lg:hidden p-2" onClick={openQuickSearch}><Search size={21}/></button>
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
      <div onKeyDown={navigateResults} id="topics-menu" className={`${menuOpen ? "flex" : "hidden"} absolute top-full w-full max-h-[80dvh] flex-col lg:static lg:flex lg:min-h-0 lg:max-h-none lg:flex-1 lg:pb-16`}>
        <div className="topic-search">
          <Search size={18}/>
          <input aria-label="Search topics" type="search" ref={search} placeholder="Search topics"
            value={searchQuery} onChange={event => {
              setLimit(12);
              setNoTextMatch(false);
              setSearchQuery(event.target.value);
              event.target.closest("aside").querySelector("nav").scrollTop = 0;
            }} onKeyDown={handleSearchKeyDown}/>
          {!searchQuery && <button className="hidden lg:block" type="button" title={"Quick search (" + quickKey + ")"} aria-keyshortcuts="Control+k Meta+k"
            aria-label="Quick search" onClick={openQuickSearch}><kbd>{quickKey}</kbd></button>}
        </div>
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
              <div key={topic.href} className="topic-result">
              <a href={topic.href}
                className="result-link"
                onClick={event => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  selectTopic(topic);
                }}>
                <span className="block font-semibold"><span>{topic.title}</span><TopicBadge node={topic.node} /></span>
                <span className="block text-xs text-slate-600 dark:text-slate-300">{topic.trail || "Map overview"}</span>
              </a>
              <a className="read-topic" href={notePath(noteHref(topic.tree, topic.node.id))}
                aria-label={"Read page for " + topic.title} title="Read topic page"
                onClick={() => setMenuOpen(false)}><FileText size={17}/></a>
              </div>
            ))}
            {results.length > limit && (
              <button type="button" className="p-2 text-sm underline" onClick={() => setLimit(limit + 12)}>
                Show more matches
              </button>
            )}
            {noTextMatch ? <p role="status" className="text-sm">No match in the visible guide text.</p> :
              !results.length && !definitions.length && !filteredMaps.length && <p className="text-sm">Press Enter to search the guide text.</p>}
          </div>
        )}
        {(!query || /pqc|post[- ]?quantum/i.test(query)) && <a href={pqc.path} className="compare-nav">
          <Library size={18}/> Post-quantum cryptography
        </a>}
        {!query && <a href="#reading-list" className="compare-nav" onClick={() => setMenuOpen(false)}>
          <Bookmark size={18}/> Reading list
        </a>}
        {filteredMaps.map(m => {
          const Icon = icons[m.id];
          const expanded = Boolean(query || opened[m.id]);
          const group = {overview: "Guide", "goals-threats": "Chapters", glossary: "Reference"}[m.id];
          return (
            <div key={m.id}>
              {!query && group && <h2 className="nav-group">{group}</h2>}
              {m.id === "glossary" && !query &&
                <a className="compare-nav" href="#compare/hmac/ed25519" onClick={() => setMenuOpen(false)}>
                  <ArrowLeftRight size={18}/> Compare operations
                </a>}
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




function useTextSize() {
  const [large, setLarge] = useState(() => {
    try { return localStorage.getItem("nutshell.large") === "true"; }
    catch { return false; }
  });
  useEffect(() => {
    document.documentElement.classList.toggle("large-type", large);
    try { localStorage.setItem("nutshell.large", String(large)); }
    catch { /* Preferences remain available for this visit. */ }
  }, [large]);
  return (
    <button className="text-size" aria-label="Larger text" aria-pressed={large}
      title="Larger text" onClick={() => setLarge(!large)}>Aa</button>
  );
}

function App() {
  const quickSearch = React.useRef(null);
  const mapIndex = React.useRef(null);
  const openQuickSearch = () => quickSearch.current?.open();
  const textSize = useTextSize();
  const { pageHash, guideLoaded, destination, setDestination } = useGuideRoute();
  const list = useReadingList(pageHash);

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
  { id: "reading-routes", name: "Reading paths", children: [] },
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
      { id: "compare-deployments", name: "Signing architectures" },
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
      { id: "claim-check", name: "Scope of AEAD guarantees" },
      { id: "ProofModelsAndTechniques", name: "Proof Techniques" },
      { id: "MathematicalStructures", name: "Mathematical Structures" },
      { id: "HardnessAssumptions", name: "Hardness Assumptions" },
    ],
  },
  { id: "glossary", name: "Glossary", children: [] },
  { id: "standards", name: "Standards & References", children: [] },
];


  return (
<>
  <QuickSearch ref={quickSearch} onRepeat={(topic, map) => {
    if (map) setDestination({ ...topic });
    else {
      document.querySelector(".topic-page h1")?.focus();
      window.scrollTo(0, 0);
    }
  }}/>
  {pageHash && <div className="topic-page">
    <PageHeader openQuickSearch={openQuickSearch} darkMode={darkMode} toggleTheme={toggleTheme} textSize={textSize}/>
    {pageHash === "#reading-list" ? <ReadingList list={list} openSearch={openQuickSearch}/> :
      pageHash.startsWith("#compare/")
      ? <Comparison hash={pageHash}/>
      : <TopicPage list={list} key={pageHash} topic={resolveNote(pageHash)}/>}
  </div>}
{guideLoaded && <div hidden={Boolean(pageHash)}>
<button className="skip-guide" onClick={() => document.querySelector("main.guide").focus()}>Skip to content</button>
<div className="flex flex-col min-h-screen font-sans text-node-text dark:text-white bg-transparent dark:bg-[#0f172a]">
    <div className="relative z-10 flex flex-1 flex-col lg:flex-row">
      {/* Sidebar */}
      <Sidebar openQuickSearch={openQuickSearch} textSize={textSize} darkMode={darkMode} toggleTheme={toggleTheme} onGlossary={setGlossaryQuery} onTopic={setDestination} maps={maps} onReferences={setReferenceQuery} />

      {/* Main */}
      <div className="min-w-0 flex-1 flex flex-col">
        {cheatSheetNode && <CheatSheet node={cheatSheetNode} onBack={() => setCheatSheetNode(null)} />}
        <div className="flex-1 flex justify-center">
<main tabIndex={-1} className="guide min-w-0 [overflow-wrap:anywhere] w-full max-w-6xl py-4 lg:py-8 px-4 sm:px-8 lg:px-10">
  <div className="relative z-10">
    <header id="overview" className="cover">
      <Knot/>
      <div className="relative z-10">
        <div className="eyebrow"><BookOpen size={17}/> Technical notes</div>
        <h1>Cryptography <br/><span>in a Nutshell</span></h1>
        <p>Primitives, protocols <span className="block sm:inline">and implementations</span></p>
        <div className="cover-links">
          <a href="#introduction">Introduction <ArrowRight size={17}/></a>
          <button type="button" aria-haspopup="dialog" onClick={() => mapIndex.current.showModal()}>
            Topic maps <Network size={17} aria-hidden="true"/>
          </button>
          <a href="#standards">References <ArrowRight size={16}/></a>
        </div>
      </div>
    </header>
    <dialog className="map-index" ref={mapIndex} aria-labelledby="map-index-title"
      onClick={event => { if (event.target === event.currentTarget) mapIndex.current.close(); }}>
      <div className="map-index-heading">
        <h2 id="map-index-title">Topic maps</h2>
        <button type="button" aria-label="Close topic maps" onClick={() => mapIndex.current.close()}><X size={21}/></button>
      </div>
      <div className="map-index-grid">
        {maps.filter(chapter => chapter.children.length).map((chapter, index) => (
          <section key={chapter.id}>
            <h3><span>{String(index + 1).padStart(2, "0")}</span>{chapter.name}</h3>
            {chapter.children.map(item => {
              const tree = item.id === "deployment" ? "DeploymentArchitectures" : item.id;
              const root = topicTrees[tree];
              if (!root) return null;
              const href = "#topic/" + tree + "/" + root.id;
              return <a key={tree} href={href} onClick={event => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                mapIndex.current.close();
                if (location.hash === href) setDestination({ ...resolveTopic(href) });
              }}>{item.name}<ArrowRight size={15} aria-hidden="true"/></a>;
            })}
          </section>
        ))}
      </div>
    </dialog>
    <a className="pq-entry" href={pqc.path}>
      <Library size={20}/><span>Post-quantum cryptography</span><small>Technical reference</small><ArrowRight size={18}/>
    </a>
    <div id="reading-routes" className="scroll-mt-4">
      <ReadingRoutes openLesson={setCheatSheetNode} />
    </div>
  <section id="introduction" className="mb-10 scroll-mt-6">
    <h2 className="text-3xl font-bold mb-2">Introduction</h2>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
      The term “encryption” occurs in descriptions of AES, AES-GCM and TLS, although the three refer to quite different objects. AES is a block cipher. GCM is a mode of operation which, together with AES, gives an authenticated encryption scheme. TLS is a protocol which can use this scheme to protect the data exchanged over a connection.
    </p>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
      Much of the terminology in cryptography is easier to place once these distinctions are clear. The notes here are organized around the security properties of interest, the constructions used to obtain them, and the assumptions under which the properties hold. Separate sections cover protocols, implementation and the mathematical background.
    </p>
    <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
      The maps give an overview of each topic. Expand a section to browse its outline or diagram. The page icon opens a separate, shareable entry for each topic.
    </p>
    <div className="intro-links flex flex-wrap gap-3">
      <button type="button" className="rounded-lg bg-violet-700 px-4 py-3 font-semibold text-white hover:bg-violet-800"
        onClick={() => setCheatSheetNode({ id: "protection" })}>
        Record protection in TLS · 5 steps
      </button>
      <button type="button" className="rounded-lg border border-violet-500 px-4 py-3 font-semibold hover:underline"
        onClick={() => setCheatSheetNode({ id: "sha256" })}>
        SHA-256, HMAC and HKDF · 3 steps
      </button>
    </div>
  </section>
<div className="chapter-rule" />

<section id="goals-threats" className="mb-12 scroll-mt-24 mb-12">

  <h2 className="text-2xl font-bold mb-4">Security Goals and Threats</h2>

  <p className="mb-4 text-base text-gray-700 dark:text-gray-300">
A security requirement has to specify what is to be protected and against whom. For a communication channel, the contents of a message, the identity of its sender and even the fact that a communication took place may each be of interest.
  </p>
  {/* Security Goals */}
<div id="SecurityGoalsAndProperties">
  <AutoTreeDOM destination={destination}
    raw={SecurityGoalsAndProperties}
    openCheatSheet={setCheatSheetNode}
  />
</div>

  <p className="mt-2 mb-6 text-base text-gray-700 dark:text-gray-300">
    <strong>Confidentiality</strong> concerns the information an observer can infer about the message. Encryption may leave its length, the timing of transmissions and the identities of the communicating parties visible.
  </p>
  <p className="mb-4">
    <strong>Integrity</strong> concerns the detection of unauthorized modifications. A message may be factually incorrect at the time of transmission and arrive with its integrity intact.
  </p>
  <p className="mb-4">
    <strong>Authentication</strong> of a peer establishes its identity in the context of a protocol. In HTTPS, for instance, the client ordinarily authenticates the server. The decision to allow a particular client access to a resource is a matter of <strong>authorization</strong>.
  </p>
  <p className="mb-6">
    Formal definitions make these goals precise. IND-CPA concerns the confidentiality of encrypted messages, while EUF-CMA concerns the authenticity of new signed or tagged messages. A scheme can meet one goal without meeting the other.
  </p>
  {/* Adversarial Capabilities */}
<div id="AdversarialCapabilities">
  <AutoTreeDOM destination={destination} raw={AdversarialCapabilities} openCheatSheet={setCheatSheetNode} />
</div>


  <p className="mt-2 text-base text-gray-700 dark:text-gray-300">
    A <a className="underline" href="#topic/AdversarialCapabilities/eavesdropper">passive observer</a> can monitor traffic. An <a className="underline" href="#topic/AdversarialCapabilities/mitm">active on-path participant</a> can also modify, delay or replay messages. An authentic message can be replayed unchanged, which is why freshness requires a separate argument.
  </p>
  <p className="mt-3">
    The distinction between network and endpoint access is equally important. An <a className="underline" href="#topic/AdversarialCapabilities/state_recovery">endpoint snapshot</a> may contain the plaintext after decryption. Application logs may retain a copy long after the session has ended.
  </p>
</section>

<div className="chapter-rule" />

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

      AES transforms one 128-bit block at a time. GCM specifies how to use a block cipher to protect a message and authenticate associated data. AES-GCM accepts a message whose length is not a multiple of 16 bytes, so the application does not have to add block padding.
    </p>
    <p className="mb-6">
      A <a className="underline" href="#topic/primitives/pedersen">Pedersen commitment</a> allows a party to commit to a value without disclosing it. The opening consists of the value and the randomness used in the commitment.
      A <a className="underline" href="#topic/primitives/bulletproofs">range proof</a> establishes that the committed value lies in a specified interval without requiring the commitment to be opened.
    </p>
<div id="GroupParametersTree">
  <AutoTreeDOM destination={destination} raw={GroupParametersTree} openCheatSheet={setCheatSheetNode} />
</div>
  <p className="mb-6">
    Parameters determine which version of an operation the participants use. For example, AES-128 and AES-256 have different key lengths but the same block size. In elliptic-curve protocols, a named group identifies the mathematical parameters that both parties use. A group number only has meaning within its protocol. Compare <a className="underline" href="#topic/GroupParametersTree/modp2048">IKE group 14</a> with <a className="underline" href="#topic/GroupParametersTree/ffdhe2048">TLS ffdhe2048</a>. Both use 2048-bit primes, but the primes differ.
  </p>
  </section>

<div className="chapter-rule" />


<section id="modes-schemes" className="mb-12">
  <h2 className="text-2xl font-bold mb-2">Modes and Support Mechanisms</h2>
  <p className="mb-6 text-base text-gray-700 dark:text-gray-300">
  
    A mode of operation specifies how a block cipher is used to process a message. For data retained over long periods, the choice of mode is only one consideration. Access to an encrypted archive also depends on the generation, storage and eventual retirement of the keys.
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

    In a format using AES-CBC with PKCS#7 padding, a 14-byte message needs two bytes to fill the 16-byte block. Both bytes have the value 2. A 16-byte message gets a full block of padding so the receiver can always tell what to remove.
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


<div className="chapter-rule" />



{/* Cryptographic Algorithms */}
<section id="algorithms" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Cryptographic Algorithms</h2>
  <p className="mb-4">
    Key establishment, peer authentication and record protection serve distinct purposes in TLS. The distinction is useful when comparing algorithms that occur in the same handshake.
  </p>
  <p className="mb-5 text-sm text-slate-600 dark:text-slate-300">
    The maps include historical designs and research proposals. An entry without a warning has no implied approval for deployment.
  </p>
  <button type="button" className="mb-5 rounded-lg bg-violet-700 px-4 py-3 font-semibold text-white hover:bg-violet-800"
    onClick={() => setCheatSheetNode({ id: "x25519" })}>
    Public keys in a TLS handshake · 4 steps
  </button>

  <a href="#compare/oaep/mlkem" className="compare-entry">
    <ArrowLeftRight size={17}/> Compare operations
  </a>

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
    In <a className="underline" href="#topic/KeyExchange/spake2">SPAKE2</a>, both parties share it.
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
    Ed25519 is a signature scheme. X25519 is a function used in Diffie–Hellman key agreement. Other signature schemes include RSA-PSS, ECDSA, ML-DSA and SLH-DSA.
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
    The mode determines which properties a construction provides. AES-CTR provides confidentiality, AES-GCM additionally authenticates the ciphertext and associated data, and XTS-AES is intended for storage confidentiality.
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

<div className="chapter-rule" />

{/* Protocols and Encodings*/}
<section id="protocols" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Protocols and Encoding</h2>
  <p className="mb-5">
    A <strong>protocol</strong> specifies the messages exchanged by the participants and the checks each performs. An <strong>encoding</strong> specifies how the constituent data are represented. The use of X.509 certificates in TLS illustrates the distinction.
  </p>
  <button type="button" className="mb-5 rounded-lg bg-violet-700 px-4 py-3 font-semibold text-white hover:bg-violet-800"
    onClick={() => setCheatSheetNode({ id: "x509" })}>
    From a certificate to a PEM file · 5 steps
  </button>

  <div id="Protocols">
    <AutoTreeDOM destination={destination} raw={Protocols} openCheatSheet={setCheatSheetNode} />
  </div>
  <h3 className="mt-3 text-xl font-bold">Authentication in different protocols</h3>
  <dl className="mt-4 space-y-4">
    <div>
      <dt className="font-semibold">HTTPS</dt>
      <dd>In a typical HTTPS connection, the browser checks the server’s certificate chain and matches the requested hostname against the identities in the certificate. HTTP/3 uses QUIC, which uses the TLS handshake but applies its own packet protection.</dd>
    </div>
    <div>
      <dt className="font-semibold">SSH</dt>
      <dd>SSH separates the server’s host key from the user’s login credentials. The client checks the host identity, then the server can authenticate the user with a separate public key.</dd>
    </div>
    <div>
      <dt className="font-semibold">End-to-end messaging</dt>
      <dd>Transport security protects the connection to a service. End-to-end messaging protects content between participants across that service. Signal describes how message keys evolve. Messaging Layer Security (MLS) also covers changes to group membership.</dd>
    </div>
    <div>
      <dt className="font-semibold">Authentication and delegated access</dt>
      <dd>OpenID Connect conveys the result of authentication to the client in an ID token. In OAuth 2.0, an access token authorizes access to a protected resource. The two tokens have different recipients and purposes.</dd>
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
  <h3 className="mt-6 text-xl font-bold">Signed and encrypted tokens</h3>
  <p className="mt-3">
    A JSON Web Token (JWT) carries claims. In a typical signed JWT, the header and payload use Base64url, so anyone holding the token can read them. A JWS signature protects integrity and authenticity. JWE adds encryption. Decoding the claims does not verify the issuer, intended audience or expiry.
  </p>
  <p className="mt-3">
    The distinction also applies to binary data. CBOR represents structured values as bytes. COSE defines ways to sign, authenticate or encrypt data using CBOR structures.
  </p>
</section>

<div className="chapter-rule" />


{/* Trust Models and Deployment Architectures*/}
<section id="trust" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Trust Models and Deployment Architectures</h2>

  <p className="mb-5">
    A signature can be verified relative to a given public key. Establishing whose key it is, and which statements its holder is authorized to sign, requires additional information.
  </p>
  <button type="button" className="mb-5 rounded-lg bg-violet-700 px-4 py-3 font-semibold text-white hover:bg-violet-800"
    onClick={() => setCheatSheetNode({ id: "trust_anchor" })}>
    Signature verification and key rotation · 4 steps
  </button>
  <p className="mb-4">
    A <strong>trust model</strong> specifies which assertions a party accepts from a given authority. In a federated system, for instance, a service may rely on an identity provider to authenticate a user and apply its own access policy to the resulting identity.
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
<div className="chapter-rule" />

{/* Libraries & Tools */}
<section id="libraries" className="mb-12">
  <h2 className="text-2xl font-bold mb-4">Libraries and Tools</h2>

  <p className="mb-5">
    The interface a library exposes determines which decisions remain with the application. A TLS implementation manages the record layer internally. An application using a general-purpose encryption interface may have to specify the record format, the associated data and a policy for key rotation.
  </p>
  <button type="button" className="rounded-lg bg-violet-700 px-4 py-3 font-semibold text-white hover:bg-violet-800"
    onClick={() => setCheatSheetNode({ id: "tink_record" })}>
    Record encryption with Tink · 4 steps
  </button>
  <div id="library-picker">
    <LibraryPicker />
  </div>

  <h3 className="text-xl font-semibold">Choosing a library</h3>
  <p className="my-4">
    Library selection depends on the platform, required formats and support period of the particular release. Maintenance of the project may continue after support for a given branch has ended.
    The map keeps <strong>Legacy</strong> entries for migration, labels prototypes as <strong>Research</strong> and flags specific limitations with <strong>Caution</strong>. Unmarked entries are examples. Check the project’s current advisories before deployment.
  </p>
  <div id="Libraries">
    <AutoTreeDOM destination={destination} raw={Libraries} openCheatSheet={setCheatSheetNode} />
  </div>

  <h3 className="mt-8 text-xl font-semibold">Formal verification</h3>
  <p className="my-4">
    A proof can show that a routine satisfies a specification for every input covered by the model. Ask which version was verified, which assumptions the proof makes and whether the deployed application uses that routine in the same way.
  </p>
  <div id="VerificationTools">
    <AutoTreeDOM destination={destination} raw={VerificationTools} openCheatSheet={setCheatSheetNode} />
  </div>

  <h3 className="mt-8 text-xl font-semibold">Test vectors and compatibility</h3>
  <p className="my-4">
    A test vector specifies an input and the expected result. Tests for a decryption routine should include inputs that must be rejected. Compatibility tests also establish whether a new release can read records produced by earlier versions.
  </p>
  <div id="TestingTools">
    <AutoTreeDOM destination={destination} raw={TestingTools} openCheatSheet={setCheatSheetNode} />
  </div>
</section>

<div className="chapter-rule" />

<section id="under-the-hood" className="mb-12 scroll-mt-24">
  <h2 className="text-2xl font-bold mb-4">Under the Hood: Assumptions and Proofs</h2>
  <p className="mb-5">
    Correctness, confidentiality and ciphertext integrity are separate properties of an authenticated encryption scheme.
    For example, a ciphertext may be valid on each of two successive presentations. A protocol that requires freshness must also specify how the receiver recognizes a repeated message.
  </p>
  <button type="button" className="mb-5 rounded-lg bg-violet-700 px-4 py-3 font-semibold text-white hover:bg-violet-800"
    onClick={() => setCheatSheetNode({ id: "record_correctness" })}>
    Properties of authenticated encryption · 4 steps
  </button>

  <h3 id="trust-assumptions" className="mb-2 text-xl font-semibold">Trust assumptions</h3>
  <p className="mb-3">
    Suppose several processes share a message authentication key. A valid tag provides evidence that a holder of the key authenticated the message.
    Since each of the processes can generate such a tag, the verifier cannot attribute it to any one of them on this evidence alone.
  </p>
  <a className="inline-block mb-5 underline" href="#DesignTrustModels">Review the trust models in Chapter 6</a>

  <h3 className="mb-2 text-xl font-semibold">Security models</h3>
  <p className="mb-4">
    A <strong>security definition</strong> states what information an observer receives, which actions are allowed and what counts as success.
    A game describes an experiment with a measurable outcome. A simulation compares what someone sees in the real protocol with what an ideal service would reveal.
  </p>
  <div id="FormalSecurityModels">
    <AutoTreeDOM destination={destination} raw={FormalSecurityModels} openCheatSheet={setCheatSheetNode} />
  </div>
  <div id="claim-check"><ClaimCheck /></div>

  <h3 className="mt-8 mb-2 text-xl font-semibold">Scope of a security proof</h3>
  <p className="mb-3">
    The conclusion of a proof depends on the model and the hypotheses of the theorem. Key storage, software defects and access policies may lie outside the model even when they are central to the security of a particular implementation.
  </p>
  <p className="mb-4">
    A <strong>concrete bound</strong> tracks quantities such as time and the number of messages. An <strong>asymptotic statement</strong> describes behavior as a parameter grows.
    <strong>Tightness</strong> describes the loss incurred in relating one guarantee to another.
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
    A computational <strong>problem</strong> specifies the inputs and the conditions a solution must satisfy.
    A <strong>hardness assumption</strong> adds a claim about how often someone with specified resources can answer correctly when inputs are sampled in a particular way.
    A proof that relies on the assumption leaves that claim conditional.
  </p>
  <p className="mb-4">
    The decision version of <a className="underline" href="#topic/HardnessAssumptions/subset_sum">subset sum</a> asks whether a given collection of integers contains a subset whose sum is a specified integer.
    The search version asks for such a subset when one exists.
  </p>
  <p className="mb-4">
    <a className="underline" href="#topic/HardnessAssumptions/cdh">CDH</a> asks for a value.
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
</div>}
</>
  );

}



export default App;
