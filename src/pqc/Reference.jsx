import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckSquare, ChevronDown, Layers, Link2, Menu, Moon, Printer, Search, Sun, X } from "lucide-react";
import { contents, sections, sources, groups, findPassages, blockId } from "./content.js";
import { metadata } from "./metadata.js";
import Worksheet from "./Worksheet.jsx";

const number = id => String(contents.findIndex(item => item.id === id) + 1).padStart(2, "0");
const labels = Object.fromEntries(contents.map(({id,title}) => [id,title]));
const refs = Object.keys(sources);
const formats = {
  scope: "Scope and terminology", kem: "ML-KEM", signatures: "Digital signatures",
  pipeline: "Standards in progress", pki: "Certificates and PKI", formats: "Object formats",
  implementation: "Implementation", examples: "Deployment reviews", policy: "Policy and dates",
};

// Decorative projection of a family of ruled surfaces.
function Weave() {
  return <svg className="pq-weave" viewBox="0 0 420 320" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="strand" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#9cfcdc"/><stop offset=".52" stopColor="#26dfcd"/><stop offset="1" stopColor="#418ee6"/>
      </linearGradient>
    </defs>
    <g transform="translate(208 163) rotate(-18) scale(.87)" stroke="url(#strand)" strokeWidth=".95">
      {Array.from({length: 55}, (_, i) => {
        const a = i * 5 - 135;
        return <path key={i} d={`M-159 ${a} C -40 ${-a-130}, 40 ${-a+130},159 ${a}`}/>;
      })}
      {Array.from({length: 38}, (_, i) => {
        const a = i * 8 - 148;
        return <path key={i} opacity=".55" d={`M${a} -132 Q ${-a} 0 ${a} 132`}/>;
      })}
    </g>
  </svg>;
}

function Index({ active, close }) {
  return <nav aria-label="Reference contents" className="pq-index">
    {groups.map(([title,...ids]) => <div key={title}>
      <h2>{title}</h2>
      {ids.map(id => <a key={id} href={"#" + id} aria-current={id === active ? "location" : undefined} onClick={close}>
        <span>{number(id)}</span>{formats[id] || labels[id]}
      </a>)}
    </div>)}
  </nav>;
}

function Finder({ dialog }) {
  const [query, setQuery] = useState("");
  const results = query.trim() ? findPassages(query) : contents;
  const close = () => dialog.current.close();
  return <dialog ref={dialog} className="pq-finder" aria-label="Find in reference" onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <div className="pq-searchrow"><Search size={18}/>
      <input type="search" aria-label="Find in reference" placeholder="Algorithm, profile or document" value={query}
        onChange={e => { setQuery(e.target.value); dialog.current.querySelector("ul").scrollTop = 0; }}
        onKeyDown={e => {
          if (e.nativeEvent.isComposing) return;
          const first = dialog.current.querySelector("li a");
          if (e.key === "Enter") first?.click();
          if (e.key === "ArrowDown") { e.preventDefault(); first?.focus(); }
        }}/>
      <button aria-label="Close search" onClick={close}><X size={19}/></button>
    </div>
    <p role="status">{!query.trim() ? "Sections" : results.length ? results.length + (results.length === 1 ? " passage" : " passages") : "No matching passage. Try a shorter term."}</p>
    <ul onKeyDown={e => {
      if (!["ArrowDown","ArrowUp"].includes(e.key)) return;
      e.preventDefault();
      const row = e.target.closest("li");
      if (e.key === "ArrowDown") row.nextElementSibling?.firstElementChild.focus();
      else (row.previousElementSibling?.firstElementChild ?? dialog.current.querySelector("input")).focus();
    }}>
      {results.map(item => <li key={item.id}><a href={"#" + item.id} onClick={close}>
        <div>{item.title}{item.section && <small>{item.section}</small>}</div><ArrowRight size={16}/>
      </a></li>)}
    </ul>
  </dialog>;
}

function Heading({ id }) {
  return <h2><span>{number(id)}</span><a href={"#" + id}>{labels[id]}</a></h2>;
}

function Passage({ section, block }) {
  const id = blockId(section, block);
  const {table} = block;
  return <div className="pq-block" id={id} tabIndex={-1}>
    <h3><a href={"#" + id}>{block.heading}<Link2 size={16} aria-hidden="true"/></a></h3>
    {block.paragraphs.map(p => <p key={p}>{p}</p>)}
    {table && <div className={"pq-table " + (table.headers.length < 4 ? "pq-prose" : "pq-data")} role="region" tabIndex={0} aria-label={block.heading}>
      <table>
        <caption className="sr-only">{block.heading}</caption>
        <thead><tr>{table.headers.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{table.rows.map(([label,...values]) => <tr key={label}>
          <th scope="row">{label}</th>{values.map((cell,i) => <td key={i}><span aria-hidden="true">{table.headers[i+1]}</span>{cell}</td>)}
        </tr>)}</tbody>
      </table>
    </div>}
    {table && table.headers.length >= 4 && <small className="pq-pan">Scroll the table horizontally for all columns.</small>}
    <div className="pq-refs">{block.refs.map(key => <a key={key} href={"#source-" + key} title={sources[key].stage}>
      [{refs.indexOf(key) + 1}] {sources[key].title.startsWith("NIST ·") ? sources[key].title.slice(7) : sources[key].title.split(" · ")[0]}
    </a>)}</div>
  </div>;
}

export default function Reference() {
  const [active,setActive] = useState("");
  const [dark,setDark] = useState(false);
  const [large,setLarge] = useState(false);
  const [menu,setMenu] = useState(false);
  const finder = useRef(null);
  const toggle = useRef(null);
  const search = () => {
    setMenu(false);
    finder.current.showModal();
    finder.current.querySelector("input").select();
  };

  useEffect(() => {
    try {
      setDark(localStorage.getItem("nutshell.theme") === "dark");
      setLarge(localStorage.getItem("nutshell.large") === "true");
    } catch { /* No storage required. */ }
    const elements = contents.map(({id}) => document.getElementById(id));
    function track() {
      const current = elements.findLast(el => el.getBoundingClientRect().top <= 155);
      setActive(current?.id || "");
    }
    function shortcut(e) {
      if (e.key === "Escape") {
        setMenu(false);
        if (toggle.current.getAttribute("aria-expanded") === "true") toggle.current.focus();
      }
      if (finder.current.open || e.isComposing || e.altKey || e.target.closest("input,select,textarea,[contenteditable]")) return;
      if (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        search();
      }
    }
    const frame = requestAnimationFrame(() => {
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
      track();
    });
    window.addEventListener("scroll",track,{passive:true});
    window.addEventListener("keydown",shortcut);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",track);
      window.removeEventListener("keydown",shortcut);
    };
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.classList.toggle("large-type", large);
  }, [dark,large]);

  useEffect(() => {
    const link = document.querySelector(".pq-index [aria-current]");
    const panel = document.getElementById("pq-nav");
    if (!link || !panel.clientHeight) return;
    const top = link.offsetTop;
    if (top < panel.scrollTop || top + link.offsetHeight > panel.scrollTop + panel.clientHeight) {
      panel.scrollTop = top - panel.clientHeight / 2;
    }
  }, [active, menu]);

  function preference(key, value, setter) {
    setter(value);
    try { localStorage.setItem("nutshell." + key, key === "theme" ? (value ? "dark" : "light") : String(value)); }
    catch { /* Use in-memory preferences. */ }
  }

  return <div className="pq" id="top">
    <a href="#scope" className="skip-guide">Skip to reference</a>
    <header className="pq-top">
      <div>
        <a className="brand" href="/"><Layers size={25}/>Nutshell</a>
        <a className="pq-back" href="/"><ArrowLeft size={15}/> Guide</a>
        <button className="pq-js pq-find" onClick={search} aria-label="Search reference"><Search size={18}/><span>Find in reference</span><kbd>/</kbd></button>
        <button className="pq-js text-size" aria-label="Larger text" aria-pressed={large} onClick={() => preference("large", !large, setLarge)}>Aa</button>
        <button className="pq-js" aria-label="Toggle dark mode" aria-pressed={dark} onClick={() => preference("theme", !dark, setDark)}>{dark ? <Sun size={19}/> : <Moon size={19}/>}</button>
        <button className="pq-js" aria-label="Print reference" onClick={() => window.print()}><Printer size={19}/></button>
      </div>
      <button ref={toggle} className="pq-menu pq-js" aria-expanded={menu} aria-controls="pq-nav" onClick={() => setMenu(!menu)}>
        <Menu size={16}/>{formats[active] || labels[active] || "Contents"}<ChevronDown size={15}/>
      </button>
    </header>
    <Finder dialog={finder}/>
    <div className="pq-layout">
      <aside id="pq-nav" className={menu ? "is-open" : ""} onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && e.relatedTarget !== toggle.current) setMenu(false); }}>
        <Index active={active} close={() => setMenu(false)}/>
      </aside>
      <main>
        <div className="pq-cover">
          <Weave/>
          <div className="pq-label">Technical reference</div>
          <h1>Post-quantum<br/><em>cryptography</em></h1>
          <p>Algorithms, protocol profiles, implementation and audit</p>
          <time dateTime={metadata.reviewed}>Reviewed 1 January 2027</time>
        </div>
        <div className="pq-start">
          <a href="#kem">Parameters <ArrowRight size={16}/></a>
          <a href="#implementation">Implementation <ArrowRight size={16}/></a>
          <a href="#policy">Transition dates <ArrowRight size={16}/></a>
          <a href="#audit"><CheckSquare size={17}/> Audit worksheet</a>
        </div>
        {sections.map(section => <section key={section.id} id={section.id} tabIndex={-1}>
          <Heading id={section.id}/>
          <p className="pq-lead">{section.intro}</p>
          {section.blocks.map(block => <Passage section={section} block={block} key={block.heading}/>)}
        </section>)}
        <section id="audit" tabIndex={-1}><Heading id="audit"/><Worksheet/></section>
        <section id="sources" tabIndex={-1}>
          <Heading id="sources"/>
          <p>Links open the issuing body’s publication or the indicated copy. Draft links identify the edition reviewed. Check for subsequent publication, corrections or withdrawal before adopting a profile.</p>
          <ol>{refs.map((key,i) => <li key={key} id={"source-" + key} tabIndex={-1}>
            <span>[{i + 1}]</span>
            <a href={sources[key].url} target="_blank" rel="noopener noreferrer">{sources[key].title} <ArrowUpRight size={15}/><small>{sources[key].stage}</small></a>
          </li>)}</ol>
        </section>
        <footer><a href="#top">Back to top ↑</a><a href="/">Return to the guide →</a></footer>
      </main>
    </div>
  </div>;
}
