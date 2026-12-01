"use client";

import { useEffect } from "react";

export default function BirthdayPopper() {
  useEffect(() => {
    const now = new Date();
    const isBirthday = now.getMonth() === 11 && now.getDate() === 14;
    if (!isBirthday) return;

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    import("canvas-confetti").then(({ default: confetti }) => {
      if (cancelled) return;

      const colors = [
        "#ff69b4",
        "#e0115f",
        "#ffd1dc",
        "#facc15",
        "#60a5fa",
        "#a78bfa",
        "#fb923c",
      ];

      const pop = (x: number, y: number, angle: number) => {
        confetti({
          particleCount: 70,
          spread: 70,
          angle,
          origin: { x, y },
          colors,
          startVelocity: 55,
          scalar: 1.1,
          ticks: 200,
          gravity: 0.9,
          decay: 0.92,
        });
      };

      // Party poppers from both bottom corners.
      pop(0, 0.7, 60);
      pop(1, 0.7, 120);

      timers.push(setTimeout(() => pop(0.15, 0.6, 70), 350));
      timers.push(setTimeout(() => pop(0.85, 0.6, 110), 700));
    });

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  return null;
}
