"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import styles from "../home.module.css";

const circle = Math.PI * 2;
const { cos, sin } = Math;

function draw(context: CanvasRenderingContext2D, time: number, tilt: number) {
  const size = context.canvas.width;
  context.clearRect(0, 0, size, size);
  context.setTransform(size / 600, 0, 0, size / 600, size / 2, size / 2);
  context.globalCompositeOperation = "lighter";
  const slope = .64 + .24 * sin(time * .42) + tilt;
  const turn = .55 + .22 * cos(time * .7);

  for (let ring = 0; ring < 116; ring++) {
    const angle = circle * ring / 116;
    const wave = 3 * angle + time;
    const radius = 156 + 20 * cos(wave);
    const width = 73 + 20 * sin(wave + .8);
    const height = 65 * sin(wave);
    const x = cos(angle);
    const y = sin(angle);
    const light = .5 + .5 * cos(angle * 2 - time * .65);

    context.beginPath();
    for (let j = 0; j <= 64; j++) {
      const t = circle * j / 64;
      const radial = radius + width * cos(t);
      const depth = height + width * sin(t);
      const u = radial * x;
      const v = radial * y * cos(slope) - depth * sin(slope);
      const perspective = 940 / (980 - (radial * y * sin(slope) + depth * cos(slope)));
      context.lineTo(
        (u * cos(turn) - v * sin(turn)) * perspective,
        (v * cos(turn) + u * sin(turn)) * perspective,
      );
    }
    context.closePath();
    context.strokeStyle = `rgba(${85 + light * 110}, 255, ${125 - light * 65}, ${.24 + .54 * light})`;
    context.lineWidth = .9 + .65 * light;
    context.stroke();
  }
  context.resetTransform();
}

export function AgentMotion() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const phase = useRef({ elapsed: 0, tilt: 0 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let last = 0;
    const state = phase.current;
    let target = state.tilt;

    function animate(now: number) {
      if (!context) return;
      if (now - last >= 1000 / 32) {
        state.elapsed += Math.min(60, now - last);
        last = now;
        state.tilt += (target - state.tilt) * .07;
        draw(context, state.elapsed * .0008, state.tilt);
      }
      frame = requestAnimationFrame(animate);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (visible && !motion.matches && !paused) frame = requestAnimationFrame(animate);
    }

    function follow(event: PointerEvent) {
      if (!element) return;
      target = .7 * (event.offsetX / element.clientWidth - .5);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    if (!paused) draw(context, state.elapsed * .0008, state.tilt);
    motion.addEventListener("change", update);
    element.addEventListener("pointermove", follow);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", update);
      element.removeEventListener("pointermove", follow);
    };
  }, [paused]);

  return (
    <div className={styles.art}>
      <canvas aria-hidden ref={canvas} width={1080} height={1080} />
      <button
        type="button"
        aria-label={paused ? "Reanudar animación" : "Pausar animación"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}
