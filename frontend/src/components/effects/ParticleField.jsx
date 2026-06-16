import { useEffect, useRef } from "react";

export default function ParticleField() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        let raf;
        let particles = [];
        let visible = true;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const resize = () => {
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = window.innerWidth + "px";
            canvas.style.height = window.innerHeight + "px";
            ctx.scale(dpr, dpr);
        };

        const init = () => {
            const count = Math.min(
                60,
                Math.floor((window.innerWidth * window.innerHeight) / 28000),
            );
            particles = Array.from({ length: count }).map(() => ({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                vx: (Math.random() - 0.5) * 0.25,
                vy: (Math.random() - 0.5) * 0.25,
                r: Math.random() * 1.2 + 0.4,
            }));
        };

        const draw = () => {
            if (!visible) {
                raf = requestAnimationFrame(draw);
                return;
            }
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
            particles.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
                if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;
                ctx.fillStyle = "rgba(255,255,255,0.4)";
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            });

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const a = particles[i];
                    const b = particles[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 140) {
                        ctx.strokeStyle = `rgba(255,255,255,${
                            0.08 * (1 - dist / 140)
                        })`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            }
            raf = requestAnimationFrame(draw);
        };

        resize();
        init();
        draw();

        window.addEventListener("resize", () => {
            resize();
            init();
        });

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => (visible = e.isIntersecting));
            },
            { threshold: 0 },
        );
        io.observe(canvas);

        return () => {
            cancelAnimationFrame(raf);
            io.disconnect();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            data-testid="particle-field"
            style={{
                position: "fixed",
                inset: 0,
                pointerEvents: "none",
                zIndex: 2,
                opacity: 0.5,
            }}
        />
    );
}
