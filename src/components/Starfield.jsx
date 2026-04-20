import { useEffect, useRef } from 'react';

export default function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = [];
    let shootingStars = [];
    let rafId = 0;
    let lastShootAt = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const density = Math.floor((width * height) / 5500);
      stars = new Array(density).fill(0).map(() => createStar());
    };

    const createStar = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.2 + 0.3,
      baseAlpha: Math.random() * 0.6 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.015 + 0.004,
      hue: Math.random() < 0.15 ? 260 + Math.random() * 30 : 240 + Math.random() * 20
    });

    const spawnShootingStar = () => {
      const startX = Math.random() * width * 0.8;
      const startY = Math.random() * height * 0.4;
      const angle = Math.PI / 4 + (Math.random() * 0.4 - 0.2);
      const speed = 8 + Math.random() * 4;
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 60 + Math.random() * 30,
        length: 120 + Math.random() * 80
      });
    };

    const tick = (t) => {
      ctx.clearRect(0, 0, width, height);

      // soft nebula glow
      const grad = ctx.createRadialGradient(
        width * 0.75,
        height * 0.2,
        0,
        width * 0.75,
        height * 0.2,
        Math.max(width, height) * 0.6
      );
      grad.addColorStop(0, 'rgba(107, 72, 255, 0.10)');
      grad.addColorStop(0.5, 'rgba(107, 72, 255, 0.03)');
      grad.addColorStop(1, 'rgba(5, 5, 16, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (const s of stars) {
        s.phase += s.speed;
        const twinkle = (Math.sin(s.phase) + 1) / 2;
        const alpha = s.baseAlpha * (0.5 + 0.5 * twinkle);
        ctx.beginPath();
        ctx.fillStyle = `hsla(${s.hue}, 90%, 88%, ${alpha})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (t - lastShootAt > 4500 + Math.random() * 3500 && shootingStars.length < 2) {
        spawnShootingStar();
        lastShootAt = t;
      }

      shootingStars = shootingStars.filter((ss) => ss.life < ss.maxLife);
      for (const ss of shootingStars) {
        ss.life += 1;
        ss.x += ss.vx;
        ss.y += ss.vy;
        const fade = 1 - ss.life / ss.maxLife;
        const tailX = ss.x - ss.vx * (ss.length / 10);
        const tailY = ss.y - ss.vy * (ss.length / 10);
        const tg = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
        tg.addColorStop(0, `rgba(232, 226, 255, ${0.9 * fade})`);
        tg.addColorStop(0.4, `rgba(167, 139, 250, ${0.5 * fade})`);
        tg.addColorStop(1, 'rgba(107, 72, 255, 0)');
        ctx.strokeStyle = tg;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${0.9 * fade})`;
        ctx.arc(ss.x, ss.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    resize();
    rafId = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
