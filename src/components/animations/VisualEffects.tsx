
"use client";

import { useEffect, useRef } from "react";

export default function VisualEffects() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    const progress = progressRef.current;

    let frame = 0;

    function handlePointerMove(event: PointerEvent) {
      if (!spotlight || event.pointerType === "touch") return;

      spotlight.style.setProperty(
        "--mouse-x",
        `${event.clientX}px`
      );

      spotlight.style.setProperty(
        "--mouse-y",
        `${event.clientY}px`
      );

      spotlight.style.opacity = "1";
    }

    function hideSpotlight() {
      if (spotlight) {
        spotlight.style.opacity = "0";
      }
    }

    function updateProgress() {
      if (!progress) return;

      const scrollableHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const percentage =
        scrollableHeight > 0
          ? Math.min(
              1,
              Math.max(0, window.scrollY / scrollableHeight)
            )
          : 0;

      progress.style.transform = `scaleX(${percentage})`;
    }

    function handleScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateProgress);
    }

    updateProgress();

    const resizeObserver = new ResizeObserver(handleScroll);
    resizeObserver.observe(document.body);

    window.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerleave", hideSpotlight);
    window.addEventListener("blur", hideSpotlight);

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();

      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      document.removeEventListener(
        "pointerleave",
        hideSpotlight
      );

      window.removeEventListener("blur", hideSpotlight);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <>
      {/* Ambient Cursor Spotlight */}

      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="cursor-spotlight"
      />

      {/* Reading Progress Indicator */}

      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] h-[3px] w-full"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#c5fa45] via-[#dce84b] to-[#ff9b48]"
        />
      </div>
    </>
  );
}
