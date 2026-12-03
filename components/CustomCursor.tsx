"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const subscribeNoop = () => () => {};

function getCursorSnapshot(): boolean {
  const isTouch =
    window.matchMedia("(pointer: coarse)").matches ||
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  return !isTouch && !prefersReducedMotion;
}

export function CustomCursor() {
  const enabled = useSyncExternalStore(subscribeNoop, getCursorSnapshot, () => false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string>("");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.45 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest<HTMLElement>("[data-cursor]");
      if (interactive) {
        setLabel(interactive.getAttribute("data-cursor") || "VIEW");
      } else {
        const clickable = target?.closest("a, button, [role='button'], input, select");
        setLabel(clickable ? "•" : "");
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [cursorX, cursorY, enabled]);

  if (!enabled || !visible) return null;

  const isExpanded = Boolean(label && label !== "•");
  const isDotActive = label === "•";

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      animate={{
        width: isExpanded ? 72 : isDotActive ? 28 : 14,
        height: isExpanded ? 72 : isDotActive ? 28 : 14,
        backgroundColor: isExpanded
          ? "rgba(17, 17, 17, 0.92)"
          : isDotActive
          ? "rgba(184, 137, 61, 0.22)"
          : "rgba(17, 17, 17, 0.78)",
        border: isExpanded
          ? "1px solid #B8893D"
          : isDotActive
          ? "1px solid #B8893D"
          : "1px solid rgba(248, 242, 231, 0.55)",
      }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {isExpanded && (
        <motion.span
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="text-[9px] font-medium tracking-[0.24em] text-[#F8F2E7] uppercase"
        >
          {label}
        </motion.span>
      )}
    </motion.div>
  );
}
