import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Tracks which fields the Freelancer has left (or that "Show what needs
 * attention" revealed), for *When errors are shown*. Presentation state only;
 * never saved.
 *
 * Leaving an empty field reveals its required message, which pushes the
 * content below it down. When the field is left by pressing a button below it,
 * that shift happens between pointer-down and pointer-up, so the button moves
 * out from under the pointer and the press is lost. To keep the press, a field
 * left while the pointer is held down is marked visited once the pointer is
 * released, just after the press has been handled.
 */
export function useVisitedFields() {
  const [visited, setVisited] = useState<ReadonlySet<string>>(() => new Set());
  const isPointerDown = useRef(false);
  const leftDuringPointer = useRef<string[]>([]);

  const addVisited = useCallback((fields: readonly string[]) => {
    if (fields.length === 0) return;
    setVisited((current) => {
      if (fields.every((field) => current.has(field))) return current;
      const next = new Set(current);
      fields.forEach((field) => next.add(field));
      return next;
    });
  }, []);

  useEffect(() => {
    const onPointerDown = () => {
      isPointerDown.current = true;
    };
    const onPointerEnd = () => {
      if (!isPointerDown.current) return;
      isPointerDown.current = false;
      const fields = leftDuringPointer.current;
      leftDuringPointer.current = [];
      // After the press handlers for this pointer-up have run.
      if (fields.length > 0) setTimeout(() => addVisited(fields), 0);
    };
    // A press released outside the window never sends pointerup, so a buttonless pointer
    // move, a key press or the window losing focus also ends it; otherwise every field left
    // afterwards would wait for a pointerup that never comes.
    const onPointerMove = (event: PointerEvent) => {
      if (event.buttons === 0) onPointerEnd();
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("pointerup", onPointerEnd, true);
    document.addEventListener("pointercancel", onPointerEnd, true);
    document.addEventListener("pointermove", onPointerMove, true);
    document.addEventListener("keydown", onPointerEnd, true);
    window.addEventListener("blur", onPointerEnd);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("pointerup", onPointerEnd, true);
      document.removeEventListener("pointercancel", onPointerEnd, true);
      document.removeEventListener("pointermove", onPointerMove, true);
      document.removeEventListener("keydown", onPointerEnd, true);
      window.removeEventListener("blur", onPointerEnd);
    };
  }, [addVisited]);

  /** Call when a field loses focus. */
  const markLeft = useCallback(
    (field: string) => {
      if (isPointerDown.current) leftDuringPointer.current.push(field);
      else addVisited([field]);
    },
    [addVisited],
  );

  const isVisited = useCallback((field: string) => visited.has(field), [visited]);

  /** Forgets every visited field (New Quote). */
  const resetVisited = useCallback(() => {
    leftDuringPointer.current = [];
    setVisited(new Set());
  }, []);

  return { isVisited, markLeft, markAllVisited: addVisited, resetVisited };
}
