// Fade each ".reveal" block in, slowly, the first time it scrolls into view.
//
// Blocks are only hidden once this script has armed them (class "rv"), so
// if it never runs nothing stays invisible. "in" is added when a block
// enters the viewport and is never removed, so scrolling back up does not
// replay it. The look of the fade is in index.css.
export function startReveal() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return () => {};

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    },
    // start a little after the block's top edge has come up into view
    { threshold: 0.08, rootMargin: "0px 0px -10% 0px" }
  );

  // Blocks this run is watching. This must not be read off the "rv" class:
  // in development React starts every effect twice (start, stop, start), and
  // the second start has to watch the blocks the first one hid, or they
  // would stay hidden for good.
  const watched = new WeakSet();
  const arm = (el) => {
    if (watched.has(el)) return;
    watched.add(el);
    if (el.classList.contains("in")) return; // already shown
    el.classList.add("rv");
    io.observe(el);
  };
  const scan = (node) => {
    if (node.nodeType !== 1) return;
    if (node.classList.contains("reveal")) arm(node);
    node.querySelectorAll(".reveal").forEach(arm);
  };

  scan(document.body);
  // pages and lists that render later (route changes, the archive tabs)
  const mo = new MutationObserver((muts) => {
    for (const m of muts) m.addedNodes.forEach(scan);
  });
  mo.observe(document.body, { childList: true, subtree: true });

  return () => {
    io.disconnect();
    mo.disconnect();
  };
}
