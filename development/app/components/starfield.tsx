"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import styles from "./starfield.module.css";

let seed = 42;

function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}

const stars = Array.from({ length: 110 }, (_, i) => ({
  id: i,
  x: random() * 100,
  y: random() * 100,
  size: 0.7 + random() * 1.8,
  opacity: 0.12 + random() * 0.55,
  duration: 4 + random() * 7,
  delay: random() * -10,
  twinkle: i % 6 === 0,
}));

export default function Starfield() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const finePointer = window.matchMedia("(pointer: fine)");

    if (reducedMotion.matches || !finePointer.matches) {
      return;
    }

    let frame = 0;

    function move(e: PointerEvent) {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 24;
        const y = (e.clientY / window.innerHeight - 0.5) * 24;

        layerRef.current?.style.setProperty("--x", `${x}px`);
        layerRef.current?.style.setProperty("--y", `${y}px`);
      });
    }

    window.addEventListener("pointermove", move, {
      passive: true,
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div className={styles.starfield} aria-hidden="true">
      <div ref={layerRef} className={styles.layer}>
        {stars.map((star) => (
          <span
            key={star.id}
            className={`${styles.star} ${
              star.twinkle ? styles.twinkle : ""
            }`}
            style={
              {
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                "--brightness": star.opacity,
                "--duration": `${star.duration}s`,
                "--delay": `${star.delay}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}