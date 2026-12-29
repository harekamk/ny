import {useEffect, useRef} from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  shape: 'rect' | 'circle' | 'heart' | 'diamond';
  life: number;
  maxLife: number;
}

const PASTEL_COLORS = [
  '#DF5A82',
  '#F5B841',
  '#B8A1D9',
  '#8FC9A3',
  '#F79DB7',
  '#7FB8E0',
  '#FFD98E',
];

interface ConfettiOverlayProps {
  burstKey: number;
  intensity?: 'gentle' | 'big';
}

export function ConfettiOverlay({burstKey, intensity = 'big'}: ConfettiOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  useEffect(() => {
    if (burstKey === 0) {
      return;
    }
    const w = window.innerWidth;
    const h = window.innerHeight;
    const count = intensity === 'big' ? 110 : 42;
    const originX = w * 0.5;
    const originY = intensity === 'big' ? h * 0.42 : h * 0.35;

    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (intensity === 'big' ? 3.2 : 1.8) + Math.random() * (intensity === 'big' ? 9.5 : 5);
      const shapes: Particle['shape'][] = ['rect', 'circle', 'heart', 'diamond'];
      particlesRef.current.push({
        x: originX + (Math.random() - 0.5) * 90,
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (intensity === 'big' ? 5.2 : 3.2),
        size: 5 + Math.random() * 7,
        color: PASTEL_COLORS[i % PASTEL_COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.24,
        shape: shapes[i % shapes.length],
        life: 0,
        maxLife: 110 + Math.random() * 80,
      });
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) {
      return;
    }

    const drawHeart = (size: number) => {
      const s = size * 0.5;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(0, -s * 0.5, -s * 1.15, -s * 0.5, -s * 1.15, s * 0.35);
      ctx.bezierCurveTo(-s * 1.15, s * 1.05, 0, s * 1.45, 0, s * 1.65);
      ctx.bezierCurveTo(0, s * 1.45, s * 1.15, s * 1.05, s * 1.15, s * 0.35);
      ctx.bezierCurveTo(s * 1.15, -s * 0.5, 0, -s * 0.5, 0, s * 0.35);
      ctx.fill();
    };

    const tick = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      ctx.clearRect(0, 0, vw, vh);

      particlesRef.current = particlesRef.current.filter((p) => p.life < p.maxLife);

      for (const p of particlesRef.current) {
        p.life += 1;
        p.vy += 0.16;
        p.vx *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;

        const alpha = Math.max(0, 1 - Math.pow(p.life / p.maxLife, 1.8));
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(-p.size * 0.55, -p.size * 0.32, p.size * 1.1, p.size * 0.64);
        } else if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 0.6);
          ctx.lineTo(p.size * 0.45, 0);
          ctx.lineTo(0, p.size * 0.6);
          ctx.lineTo(-p.size * 0.45, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          drawHeart(p.size * 0.95);
        }
        ctx.restore();
      }

      if (particlesRef.current.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        ctx.clearRect(0, 0, vw, vh);
      }
    };

    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(tick);
    }

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [burstKey, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
