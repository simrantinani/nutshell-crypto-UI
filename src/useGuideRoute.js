import { useEffect, useState } from "react";
import { resolveTopic } from "./topicSearch.js";
import { resolveNote } from "./topicPages.js";
import { publicPath, routeKey, siteDescription, siteTitle, topicMetadata } from "./sitePages.js";

function isPage(key) {
  return key === "#reading-list" || key.startsWith("#notes/") || key.startsWith("#compare/");
}

function normalizeAddress(key) {
  if (location.pathname !== "/" && !location.pathname.startsWith("/notes/")) return;
  const path = publicPath(key);
  if (location.pathname + location.hash !== path) {
    const url = new URL(path, location.origin);
    url.search = location.search;
    history.replaceState(history.state, "", url);
  }
}

export default function useGuideRoute() {
  const [pageHash, setPageHash] = useState(() => {
    const key = routeKey(location);
    return isPage(key) ? key : "";
  });
  const [destination, setDestination] = useState(() => resolveTopic(location.hash));
  // Preserve an already explored map, but avoid mounting the entire guide
  // when a reader lands directly on a note or comparison.
  const [guideLoaded, setGuideLoaded] = useState(!pageHash);

  useEffect(() => {
    function restore() {
      const key = routeKey(location);
      normalizeAddress(key);
      if (isPage(key)) {
        setPageHash(key);
        return;
      }
      setGuideLoaded(true);
      setPageHash("");
      const topic = resolveTopic(key);
      setDestination(topic && { ...topic });
      if (key === "#overview") requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        document.querySelector("main.guide")?.focus({ preventScroll: true });
      });
    }

    function navigate(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey) return;
      const link = event.target.closest('a[href^="/notes/"],a[href^="/#"]');
      if (!link || link.target || link.hasAttribute("download")) return;
      event.preventDefault();
      if (location.href !== link.href) history.pushState(null, "", link.href);
      restore();
    }

    normalizeAddress(routeKey(location));
    document.addEventListener("click", navigate);
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", restore);
    return () => {
      document.removeEventListener("click", navigate);
      window.removeEventListener("popstate", restore);
      window.removeEventListener("hashchange", restore);
    };
  }, []);

  useEffect(() => {
    const topic = resolveNote(pageHash);
    const metadata = topic ? topicMetadata(topic) : { path: "/", description: siteDescription, title: siteTitle };
    if (!pageHash || topic) document.title = metadata.title;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = new URL(metadata.path, canonical.href).href;
    for (const name of ["description", "og:description", "og:title", "og:url"]) {
      const tag = document.head.querySelector(`meta[name="${name}"],meta[property="${name}"]`);
      if (tag) tag.content = name === "og:url" ? canonical.href :
        name === "og:title" ? metadata.title : metadata.description;
    }
  }, [pageHash]);

  return { pageHash, guideLoaded, destination, setDestination };
}
