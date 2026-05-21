// hooks/useScrollDirection.ts
import { useState, useEffect, useRef } from "react";

export function useScrollDirection(): "up" | "down" | null {
  const [direction, setDirection] = useState<"up" | "down" | null>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    function handler() {
      const y = window.scrollY;
      setDirection(y > lastScrollY.current ? "down" : "up");
      lastScrollY.current = y;
    }
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return direction;
}
