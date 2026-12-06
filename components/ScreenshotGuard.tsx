"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Reason = "first" | "screenshot";

export default function ScreenshotGuard() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<Reason>("first");

  useEffect(() => {
    try {
      if (!window.sessionStorage.getItem("tlf-album-warning")) {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    }

    const hideContent = () => {
      document.documentElement.classList.add("is-screenshot-blocked");
      window.setTimeout(() => {
        document.documentElement.classList.remove("is-screenshot-blocked");
      }, 1400);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const isPrintScreen = e.key === "PrintScreen" || e.code === "PrintScreen";
      const isSaveOrPrint = (e.metaKey || e.ctrlKey) && (key === "s" || key === "p");
      if (isPrintScreen || isSaveOrPrint) {
        e.preventDefault();
        setReason("screenshot");
        setOpen(true);
        hideContent();
      }
    };

    const onContextMenu = (e: MouseEvent) => e.preventDefault();
    const onDragStart = (e: DragEvent) => e.preventDefault();
    const onCopy = (e: ClipboardEvent) => e.preventDefault();

    window.addEventListener("keydown", onKeyDown, { capture: true });
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    document.addEventListener("copy", onCopy);

    return () => {
      window.removeEventListener("keydown", onKeyDown, { capture: true });
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
      document.removeEventListener("copy", onCopy);
    };
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      window.sessionStorage.setItem("tlf-album-warning", "1");
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <>
      <div className="print-warning" aria-hidden="true">
        <p>Screenshots and printing are not permitted.</p>
        <p>All photographs © Jakob Visintin.</p>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="guard-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            role="dialog"
            aria-modal="true"
            aria-label="Screenshot warning"
          >
            <motion.div
              className="guard-card"
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
            >
              <motion.div
                className="guard-icon"
                animate={{ rotate: [0, -8, 8, -8, 0] }}
                transition={{ duration: 0.8, delay: 0.3 }}
                aria-hidden="true"
              >
                ⚠
              </motion.div>
              <p className="label" style={{ marginBottom: 16 }}>
                <span>Please don&apos;t screenshot</span>
              </p>
              <h2
                className="display"
                style={{ fontSize: "clamp(32px, 6vw, 64px)", marginBottom: 16 }}
              >
                These frames are protected.
              </h2>
              <p
                style={{
                  color: "var(--grey)",
                  fontSize: 14,
                  lineHeight: 1.7,
                  marginBottom: 28,
                }}
              >
                {reason === "screenshot"
                  ? "Screenshots and downloads are not allowed. Every photograph here is the work of Jakob Visintin."
                  : "Every photograph here is the work of Jakob Visintin. Please don't screenshot, save or repost without permission."}
              </p>
              <button type="button" className="btn" onClick={dismiss}>
                I understand
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
