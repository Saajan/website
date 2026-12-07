import { useCallback, useEffect, useRef, useState } from "react";

/** Anything with a `current` element, so both `useRef` flavours fit. */
type ElementRef = { current: HTMLElement | null };

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

/** True while the user asks the OS for less motion. */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

/** The index a timeline is showing, clamped to the item count. */
export function useActiveIndex(count: number, initial = 0) {
  const [raw, setRaw] = useState(initial);
  const active = clamp(raw, 0, Math.max(0, count - 1));
  const set = useCallback(
    (next: number) => setRaw(clamp(next, 0, Math.max(0, count - 1))),
    [count],
  );
  return [active, set] as const;
}

/**
 * Wheel, arrow keys and vertical drag for a timeline that steps through its
 * items rather than scrolling. The wheel only steps while there is somewhere to
 * go, so the page keeps scrolling at either end.
 */
export function useStepControls(
  ref: ElementRef,
  { count, active, onStep }: { count: number; active: number; onStep: (delta: number) => void },
) {
  const state = useRef({ count, active, onStep });
  useEffect(() => {
    state.current = { count, active, onStep };
  }, [count, active, onStep]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let lastWheel = 0;
    let down = false;
    let moved = false;
    let startY = 0;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const next = state.current.active + dir;
      if (next < 0 || next >= state.current.count) return;
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheel < 380) return;
      lastWheel = now;
      state.current.onStep(dir);
    };
    const onKey = (e: KeyboardEvent) => {
      const step =
        e.key === "ArrowDown" || e.key === "ArrowRight"
          ? 1
          : e.key === "ArrowUp" || e.key === "ArrowLeft"
            ? -1
            : e.key === "Home"
              ? -state.current.count
              : e.key === "End"
                ? state.current.count
                : 0;
      if (!step) return;
      e.preventDefault();
      state.current.onStep(step);
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      down = true;
      moved = false;
      startY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dy = e.clientY - startY;
      if (Math.abs(dy) >= 44) {
        state.current.onStep(dy < 0 ? 1 : -1);
        startY = e.clientY;
        moved = true;
      }
    };
    const onUp = () => {
      down = false;
    };
    // A drag that stepped should not also click the item it ended on.
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.stopPropagation();
        e.preventDefault();
        moved = false;
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("keydown", onKey);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("click", onClick, true);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("click", onClick, true);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [ref]);
}
