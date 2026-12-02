"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const PORTAL_ZOOM_DISTANCE = 600;

export function GalaxyPortal() {
  const router = useRouter();
  const shellRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const didEnter = useRef(false);

  const scale = 1 + progress * 11;
  const opacity = Math.max(0, 1 - Math.max(0, (progress - 0.8) / 0.2));

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    const handleWheel = (event: globalThis.WheelEvent) => {
      if (!shell.matches(":hover")) return;
      const zoomDelta = -event.deltaY;
      if (zoomDelta <= 0 && progressRef.current === 0) return;

      event.preventDefault();
      const nextProgress = Math.max(
        0,
        Math.min(1, progressRef.current + zoomDelta / PORTAL_ZOOM_DISTANCE),
      );
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      if (nextProgress === 1 && !didEnter.current) {
        didEnter.current = true;
        router.push("/about");
      }
    };

    shell.addEventListener("wheel", handleWheel, { passive: false });
    return () => shell.removeEventListener("wheel", handleWheel);
  }, [router]);

  const handlePointerLeave = () => {
    setIsHovered(false);
    progressRef.current = 0;
    setProgress(0);
    didEnter.current = false;
  };

  return (
    <div
      ref={shellRef}
      className={`galaxy-portal-shell${isHovered ? " galaxy-portal-hovered" : ""}`}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={handlePointerLeave}
      style={{ opacity }}
    >
      <div
        aria-hidden="true"
        className="galaxy-portal"
        style={{
          transform: `rotate(${progress * 45}deg) scale(${scale})`,
        }}
      >
        <div className="galaxy-orbit galaxy-orbit-near" />
        <div className="galaxy-orbit galaxy-orbit-far" />
        <div className="galaxy-nebula" />
        <div className="galaxy-core" />
        <span className="galaxy-star" />
        <span className="galaxy-star" />
        <span className="galaxy-star" />
        <span className="galaxy-star" />
      </div>
      <span className="galaxy-portal-label">
        {isHovered ? "Scroll to zoom in" : "Hover to activate"}
      </span>
    </div>
  );
}
