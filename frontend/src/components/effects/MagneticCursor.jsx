import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsapSetup";

export default function MagneticCursor() {
    const dot = useRef(null);
    const ring = useRef(null);

    useEffect(() => {
        if (window.matchMedia("(max-width: 768px)").matches) return;

        const xDot = gsap.quickTo(dot.current, "x", {
            duration: 0.12,
            ease: "power3",
        });
        const yDot = gsap.quickTo(dot.current, "y", {
            duration: 0.12,
            ease: "power3",
        });
        const xRing = gsap.quickTo(ring.current, "x", {
            duration: 0.45,
            ease: "power3",
        });
        const yRing = gsap.quickTo(ring.current, "y", {
            duration: 0.45,
            ease: "power3",
        });

        const onMove = (e) => {
            xDot(e.clientX);
            yDot(e.clientY);
            xRing(e.clientX);
            yRing(e.clientY);
        };

        const onEnter = () => {
            gsap.to(ring.current, {
                scale: 1.6,
                duration: 0.3,
                ease: "power2.out",
            });
            gsap.to(dot.current, { scale: 0, duration: 0.2 });
        };
        const onLeave = () => {
            gsap.to(ring.current, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out",
            });
            gsap.to(dot.current, { scale: 1, duration: 0.2 });
        };

        window.addEventListener("mousemove", onMove);
        const targets = document.querySelectorAll(
            "a, button, [data-cursor='hover']",
        );
        targets.forEach((t) => {
            t.addEventListener("mouseenter", onEnter);
            t.addEventListener("mouseleave", onLeave);
        });

        return () => {
            window.removeEventListener("mousemove", onMove);
            targets.forEach((t) => {
                t.removeEventListener("mouseenter", onEnter);
                t.removeEventListener("mouseleave", onLeave);
            });
        };
    }, []);

    return (
        <>
            <div
                ref={dot}
                aria-hidden="true"
                className="hidden md:block"
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: 6,
                    height: 6,
                    background: "#fff",
                    borderRadius: "50%",
                    pointerEvents: "none",
                    zIndex: 10000,
                    transform: "translate(-50%, -50%)",
                    mixBlendMode: "difference",
                }}
            />
            <div
                ref={ring}
                aria-hidden="true"
                className="hidden md:block"
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: 32,
                    height: 32,
                    border: "1.5px solid rgba(255,255,255,0.7)",
                    borderRadius: "50%",
                    pointerEvents: "none",
                    zIndex: 9999,
                    transform: "translate(-50%, -50%)",
                    mixBlendMode: "difference",
                }}
            />
        </>
    );
}
