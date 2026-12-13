/**
 * Elastic Pull (Grab) Animation
 * Sections stretch upward elastically as they approach viewport top,
 * then snap into place with a spring-like feel.
 */
{
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  // Sections to apply the grab effect to (skip hero)
  const GRAB_SECTIONS = [
    "#filosofi",
    "#mengapa",
    "#hubungan",
    "#visi",
    "#program",
    "#azra",
    "#dukung"
  ];

  const sections = GRAB_SECTIONS
    .map(sel => document.querySelector(sel))
    .filter(Boolean);

  if (!sections.length) return;

  // Mark sections for grab
  sections.forEach(sec => sec.setAttribute("data-grab", ""));

  let rafId = 0;
  let lastScrollY = window.scrollY;
  let isScrollingDown = true;

  // Spring physics constants
  const STIFFNESS = 0.15;    // How strong the pull is
  const DAMPING = 0.85;      // How quickly it settles
  const THRESHOLD = 0.35;    // Viewport fraction where pull starts (35% from top)
  const MAX_PULL = 40;       // Maximum pull distance in px
  const SNAP_DISTANCE = 8;   // Distance from top where snap triggers

  // Per-section state
  const state = new Map();
  sections.forEach(sec => {
    state.set(sec, {
      pull: 0,
      velocity: 0,
      targetPull: 0,
      isSnapping: false,
      wasSnapping: false
    });
  });

  function update() {
    const viewportH = window.innerHeight;
    const scrollY = window.scrollY;
    isScrollingDown = scrollY > lastScrollY;
    lastScrollY = scrollY;

    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      const st = state.get(sec);

      // Distance from section top to viewport top (negative = above viewport)
      const distToTop = rect.top;

      // Section height
      const secH = rect.height;

      // Calculate pull factor (0 to 1)
      // Pull starts when section top is at THRESHOLD * viewportH from top
      const pullStart = viewportH * THRESHOLD;
      let pullFactor = 0;

      if (distToTop < pullStart && distToTop > -secH) {
        // Section is entering the pull zone from bottom
        const progress = 1 - Math.max(0, distToTop) / pullStart;
        pullFactor = Math.min(1, Math.max(0, progress));
      } else if (distToTop <= 0 && distToTop > -secH) {
        // Section top is at or above viewport top - full pull then snap
        pullFactor = 1;
      }

      // Target pull distance (negative = upward)
      st.targetPull = -pullFactor * MAX_PULL;

      // Snap zone: when section top is very close to viewport top
      const inSnapZone = distToTop <= SNAP_DISTANCE && distToTop > -SNAP_DISTANCE && distToTop <= 0;

      if (inSnapZone && !st.isSnapping) {
        st.isSnapping = true;
        st.targetPull = 0; // Snap back to 0
        sec.classList.add("grab-snap");
        sec.classList.remove("grabbing");
      } else if (!inSnapZone && st.isSnapping) {
        st.isSnapping = false;
        sec.classList.remove("grab-snap");
        sec.classList.add("grabbing");
      } else if (!st.isSnapping && pullFactor > 0) {
        sec.classList.add("grabbing");
        sec.classList.remove("grab-snap");
      } else {
        sec.classList.remove("grabbing", "grab-snap");
      }

      // Spring physics integration
      const displacement = st.targetPull - st.pull;
      const force = displacement * STIFFNESS;
      st.velocity = (st.velocity + force) * DAMPING;
      st.pull += st.velocity;

      // Apply transform
      if (Math.abs(st.pull) > 0.1 || Math.abs(st.velocity) > 0.1) {
        sec.style.transform = `translateY(${st.pull.toFixed(2)}px)`;
      } else if (st.pull !== 0) {
        st.pull = 0;
        st.velocity = 0;
        sec.style.transform = "";
      }
    });

    rafId = requestAnimationFrame(update);
  }

  // Start animation loop
  update();

  // Cleanup on page unload
  window.addEventListener("beforeunload", () => {
    cancelAnimationFrame(rafId);
  });

  // Recalculate on resize
  let resizeRaf = 0;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => {
      // Force recalculation by resetting state
      sections.forEach(sec => {
        const st = state.get(sec);
        st.pull = 0;
        st.velocity = 0;
        st.targetPull = 0;
      });
    });
  }, { passive: true });
}