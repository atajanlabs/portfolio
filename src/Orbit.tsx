import { useEffect, useRef } from "react";

// Wireframe sphere drawn behind the hero. Follows the pointer, respects reduced motion.
export default function Orbit() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let width = 0,
      height = 0,
      frame = 0,
      phase = 0.55,
      lastTime = 0;
    let inView = true;
    const pointer = { x: 0, y: 0, currentX: 0, currentY: 0 };
    // Cache unit geometry once; each frame only rotates and scales it.
    const rings = Array.from({ length: 38 }, (_, ring) => {
      const latitude = (ring / 37) * Math.PI;
      const points = new Float32Array(121 * 3);
      for (let point = 0; point <= 120; point++) {
        const angle = (point / 120) * Math.PI * 2;
        points[point * 3] = Math.cos(angle) * Math.sin(latitude);
        points[point * 3 + 1] = Math.sin(angle) * Math.sin(latitude);
        points[point * 3 + 2] = Math.cos(latitude);
      }
      return points;
    });
    function draw() {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      const wide = width > 900;
      const centerX = wide ? width * 0.72 : width * 0.5;
      const centerY = wide ? height * 0.5 : height * 0.26;
      const radius = wide
        ? Math.min(width * 0.26, height * 0.42)
        : Math.min(width * 0.46, height * 0.22);
      context.strokeStyle = "rgba(255, 91, 31, 0.5)";
      context.lineWidth = 0.7;
      const tilt = 0.48 + pointer.currentX * 0.3;
      const twist = phase + pointer.currentY * 0.3;
      const cosTwist = Math.cos(twist),
        sinTwist = Math.sin(twist);
      const cosTilt = Math.cos(tilt),
        sinTilt = Math.sin(tilt);
      context.beginPath();
      for (const points of rings) {
        for (let point = 0; point <= 120; point++) {
          const x = points[point * 3] * radius,
            y = points[point * 3 + 1] * radius;
          const depth = points[point * 3 + 2] * radius;
          const rotatedX = x * cosTwist - depth * sinTwist;
          const rotatedZ = x * sinTwist + depth * cosTwist;
          const rotatedY = y * cosTilt - rotatedZ * sinTilt;
          if (point === 0)
            context.moveTo(centerX + rotatedX, centerY + rotatedY);
          else context.lineTo(centerX + rotatedX, centerY + rotatedY);
        }
      }
      context.stroke();
    }
    function tick(time: number) {
      const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16;
      lastTime = time;
      phase += elapsed * 0.00009;
      // Time-based easing keeps the tilt equally responsive at 60 Hz and 120 Hz.
      const ease = 1 - Math.exp(-elapsed / 160);
      pointer.currentX += (pointer.x - pointer.currentX) * ease;
      pointer.currentY += (pointer.y - pointer.currentY) * ease;
      draw();
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      lastTime = 0;
      draw();
      if (!motion.matches && !document.hidden && inView)
        frame = requestAnimationFrame(tick);
    }
    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      sync();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    const onMove = (event: PointerEvent) => {
      if (!finePointer.matches) return;
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const onLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    resize.observe(canvas);
    intersection.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);
  return <canvas ref={canvasRef} className="orbit" aria-hidden="true" />;
}
