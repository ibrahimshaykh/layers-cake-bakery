import type Lenis from "lenis";

// The page's single Lenis instance, set by <SmoothScroll>. Kept here so
// anchor links and the loader can reach it without prop drilling.
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

/** Smoothly scroll to an in-page anchor like "#menu". Returns false if there is none. */
export function scrollToHash(href: string) {
  if (!href.startsWith("#")) return false;
  const target = href === "#top" ? 0 : document.querySelector<HTMLElement>(href);
  if (target === null) return false;
  if (instance) {
    instance.scrollTo(target, { duration: 1.4 });
  } else if (target === 0) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  return true;
}

/** onClick handler for <a href="#..."> that routes the jump through Lenis. */
export function onAnchorClick(e: React.MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute("href") ?? "";
  if (scrollToHash(href)) e.preventDefault();
}
