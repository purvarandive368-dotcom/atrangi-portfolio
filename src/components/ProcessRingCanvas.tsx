import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface ProcessRingCanvasProps {
  progress: number; // 0 .. 1
  stepLabel: string;
  totalSteps: number;
}

export function ProcessRingCanvas({
  progress,
  stepLabel,
  totalSteps,
}: ProcessRingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const currentRef = useRef(progress);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const draw = () => {
      const diff = progress - currentRef.current;
      if (Math.abs(diff) > 0.002) {
        currentRef.current += diff * 0.1;
      } else {
        currentRef.current = progress;
      }

      const dpr = window.devicePixelRatio || 1;
      const size = 280;
      if (canvas.width !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      const fg = theme === 'dark' ? '#FFFFFF' : '#000000';
      const muted = theme === 'dark' ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.16)';
      const tickColor = theme === 'dark' ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.28)';

      const cx = size / 2;
      const cy = size / 2;
      const r = 104;

      // Perimeter tick marks (48 ticks)
      for (let i = 0; i < 48; i++) {
        const angle = (i / 48) * Math.PI * 2 - Math.PI / 2;
        const major = i % 16 === 0;
        const r1 = r + 12;
        const r2 = r + (major ? 22 : 17);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
        ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2);
        ctx.strokeStyle = major ? fg : tickColor;
        ctx.lineWidth = major ? 1.5 : 1;
        ctx.stroke();
      }

      // Background track circle
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = muted;
      ctx.lineWidth = 6;
      ctx.stroke();

      // Active arc
      const startAngle = -Math.PI / 2;
      const endAngle = startAngle + Math.PI * 2 * currentRef.current;
      ctx.beginPath();
      ctx.arc(cx, cy, r, startAngle, endAngle);
      ctx.strokeStyle = fg;
      ctx.lineWidth = 6;
      ctx.lineCap = 'butt';
      ctx.stroke();

      ctx.restore();

      if (Math.abs(progress - currentRef.current) > 0.002) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, [progress, theme]);

  return (
    <div className="relative w-[280px] h-[280px] mx-auto flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="w-[280px] h-[280px] block"
        aria-hidden="true"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="font-bold text-[44px] leading-none tracking-[-0.05em] tabular-nums">
          {stepLabel}
        </span>
        <span className="t-label text-[var(--fg-muted)] mt-2">
          OF 0{totalSteps}
        </span>
      </div>
    </div>
  );
}
