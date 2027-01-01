import { useState } from "react";
import { Bookmark, Check, Layers, Link2, Moon, Search, Sun } from "lucide-react";

export function ShareLink() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("copied");
    } catch {
      setStatus("select");
    }
  }
  return (
    <div className="share-note">
      <button onClick={copy} aria-live="polite" title={status === "copied" ? "Copied" : "Copy link"}>
        {status === "copied" ? <><Check size={16}/><span>Copied</span></> : <><Link2 size={16}/><span>Copy link</span></>}
      </button>
      {status === "select" && <input aria-label="Page link" readOnly value={window.location.href}
        autoFocus onFocus={event => event.target.select()}/>}
    </div>
  );
}

export function PageHeader({ openQuickSearch, darkMode, toggleTheme, textSize }) {
  return (
      <header>
        <div className="page-inner">
          <a href="/#overview" className="brand"><Layers size={27}/>Nutshell</a>
          <a className="list-shortcut" href="/#reading-list" title="Reading list" aria-label="Reading list">
            <Bookmark size={19}/><span className="hidden sm:inline">Reading list</span>
          </a>
          <button aria-label="Quick search" title="Search topics (/)" onClick={openQuickSearch}><Search size={20}/></button>
          {textSize}
          <button onClick={toggleTheme} aria-label="Toggle dark mode" aria-pressed={darkMode}>
            {darkMode ? <Sun size={20}/> : <Moon size={20}/>}
          </button>
        </div>
      </header>
  );
}
