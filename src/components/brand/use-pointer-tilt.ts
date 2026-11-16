import { useCallback, useEffect, useRef } from "react";

/**
 * Writes pointer position to CSS variables (--rx, --ry, --px, --py) on the element,
 * without re-rendering React. Disabled when the user prefers reduced motion or on
 * devices without a fine pointer, so the 3D falls back to a static, gentle angle.
 */
export function usePointerTilt<T extends HTMLElement>(maxDeg = 8) {
  const ref = useRef<T>(null);
  const enabled = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    enabled.current = !reduce && fine;
  }, []);

  const onPointerMove = useCallback(
    (e: React.PointerEvent<T>) => {
      const el = ref.current;
      if (!el || !enabled.current) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--ry", `${x * maxDeg * 2}deg`);
      el.style.setProperty("--rx", `${-y * maxDeg * 2}deg`);
      el.style.setProperty("--px", `${(x + 0.5) * 100}%`);
      el.style.setProperty("--py", `${(y + 0.5) * 100}%`);
    },
    [maxDeg],
  );

  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  }, []);

  return { ref, onPointerMove, onPointerLeave };
}
