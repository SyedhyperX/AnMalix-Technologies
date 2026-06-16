import { useEffect, useRef, useState } from "react";
import { gsap } from "../../lib/gsapSetup";

export default function Preloader({ onDone }) {
    const [count, setCount] = useState(0);
    const wrapRef = useRef(null);
    const logoRef = useRef(null);

    useEffect(() => {
        const start = performance.now();
        const duration = 1600;
        let raf;
        const tick = () => {
            const elapsed = performance.now() - start;
            const p = Math.min(elapsed / duration, 1);
            setCount(Math.floor(p * 100));
            if (p < 1) raf = requestAnimationFrame(tick);
            else {
                gsap.to(wrapRef.current, {
                    yPercent: -100,
                    duration: 1.1,
                    ease: "expo.inOut",
                    delay: 0.25,
                    onComplete: () => onDone && onDone(),
                });
            }
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [onDone]);

    return (
        <div
            ref={wrapRef}
            data-testid="preloader"
            style={{
                position: "fixed",
                inset: 0,
                background: "#000",
                zIndex: 10001,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "3rem",
            }}
        >
            <div
                ref={logoRef}
                style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 900,
                    fontSize: "clamp(2.5rem, 7vw, 5rem)",
                    letterSpacing: "-0.04em",
                    color: "#fff",
                }}
            >
                ANMALIX
            </div>
            <div
                style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.3em",
                    color: "rgba(255,255,255,0.55)",
                    display: "flex",
                    gap: "1rem",
                    alignItems: "center",
                }}
            >
                <span>LOADING</span>
                <span style={{ width: 200, height: 1, background: "rgba(255,255,255,0.15)", position: "relative" }}>
                    <span
                        style={{
                            position: "absolute",
                            left: 0,
                            top: 0,
                            height: "100%",
                            width: `${count}%`,
                            background: "#fff",
                            transition: "width 0.05s linear",
                        }}
                    />
                </span>
                <span style={{ fontFamily: "var(--font-mono)", color: "#fff" }}>
                    {String(count).padStart(3, "0")}
                </span>
            </div>
        </div>
    );
}
