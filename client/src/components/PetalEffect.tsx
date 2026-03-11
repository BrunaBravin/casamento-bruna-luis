/**
 * PetalEffect — Pétalas de rosa caindo suavemente
 * Usado na seção medieval antes da transição para neve
 */
import { useEffect, useRef } from "react";

interface Petal {
  x: number;
  y: number;
  size: number;
  speed: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  swayAmplitude: number;
  swaySpeed: number;
}

export default function PetalEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const petals: Petal[] = [];
    const MAX_PETALS = 30;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < MAX_PETALS; i++) {
      petals.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        size: Math.random() * 8 + 4,
        speed: Math.random() * 0.8 + 0.3,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        opacity: Math.random() * 0.4 + 0.2,
        swayAmplitude: Math.random() * 2 + 1,
        swaySpeed: Math.random() * 0.02 + 0.005,
      });
    }

    const drawPetal = (petal: Petal) => {
      ctx.save();
      ctx.translate(petal.x, petal.y);
      ctx.rotate(petal.rotation);
      ctx.globalAlpha = petal.opacity;
      ctx.beginPath();
      ctx.moveTo(0, -petal.size);
      ctx.bezierCurveTo(
        petal.size * 0.6, -petal.size * 0.6,
        petal.size * 0.6, petal.size * 0.3,
        0, petal.size
      );
      ctx.bezierCurveTo(
        -petal.size * 0.6, petal.size * 0.3,
        -petal.size * 0.6, -petal.size * 0.6,
        0, -petal.size
      );
      ctx.fillStyle = "#900020";
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      petals.forEach((petal) => {
        drawPetal(petal);
        petal.y += petal.speed;
        petal.x += Math.sin(petal.y * petal.swaySpeed) * petal.swayAmplitude * 0.3;
        petal.rotation += petal.rotationSpeed;
        if (petal.y > canvas.height + 20) {
          petal.y = -20;
          petal.x = Math.random() * canvas.width;
        }
      });
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 40 }}
    />
  );
}