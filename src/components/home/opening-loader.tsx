"use client";

import { useEffect, useState } from "react";
import { gsap } from "gsap";

const KEY = "green-opening-seen";

export function OpeningLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(KEY)) return;
    const frame = window.requestAnimationFrame(() => {
      setVisible(true);
      sessionStorage.setItem(KEY, "1");
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const tl = gsap.timeline({
      onComplete: () => setVisible(false),
    });
    tl.fromTo(
      "[data-opening-logo]",
      { autoAlpha: 0, y: 10 },
      { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" }
    ).to("[data-opening-root]", { autoAlpha: 0, duration: 0.5, delay: 0.6 });
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      data-opening-root
      className="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-[var(--charcoal)] text-white"
    >
      <p data-opening-logo className="font-serif text-3xl tracking-[0.16em]">
        green
      </p>
    </div>
  );
}
