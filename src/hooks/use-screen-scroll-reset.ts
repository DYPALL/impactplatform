import { useEffect, useRef } from "react";

/** Router navigation handles pages; this handles screen changes within a page. */
export function useScreenScrollReset(screenKey: string | number) {
  const previousScreen = useRef(screenKey);

  useEffect(() => {
    if (previousScreen.current === screenKey) return;
    previousScreen.current = screenKey;
    // Override CSS smooth scrolling so the new screen starts at the top immediately.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [screenKey]);
}