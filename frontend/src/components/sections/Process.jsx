import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsapSetup";
import GhostNumber from "../ui-anmalix/GhostNumber";
import SectionLabel from "../ui-anmalix/SectionLabel";
import { PROCESS } from "../../data/content";

export default function Process() {
    const lineRef = useRef(null);
    const dotRef = useRef(null);
    const stepsRef = useRef([]);
    const [active, setActive] = useState(0);

    useEffect(() => {
        const line = lineRef.current;
        if (!line) return;

        gsap.fromTo(
            line,
            { scaleX: 0, transformOrigin: "left center" },
            {
                scaleX: 1,
                duration: 1.6,
                ease: "power2.inOut",
                scrollTrigger: {
                    trigger: line,
                    start: "top 80%",
                },
            },
        );

        const onScroll = () => {
            const steps = stepsRef.current.filter(Boolean);
            const center = window.innerHeight / 2;
            let closest = 0;
            let dist = Infinity;
            steps.forEach((s, i) => {
                const rect = s.getBoundingClientRect();
                const c = rect.left + rect.width / 2;
                const d = Math.abs(c - window.innerWidth / 2);
                if (d < dist) {
                    dist = d;
                    closest = i;
                }
                // vertical proximity for mobile
                const cy = rect.top + rect.height / 2;
                if (Math.abs(cy - center) < 200 && window.innerWidth < 768) {
                    closest = i;
                }
            });
            setActive(closest);
        };
        window.addEventListener("scroll", onScroll);
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <section
            id="process"
            data-testid="process-section"
            style={{
                position: "relative",
                padding: "8rem 2rem",
                zIndex: 3,
            }}
        >
            <GhostNumber number="05" />

            <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
                <SectionLabel testId="process-label">— THE METHOD</SectionLabel>
                <h2
                    style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 900,
                        fontSize: "clamp(2.5rem, 6vw, 5rem)",
                        letterSpacing: "-0.04em",
                        lineHeight: 1,
                        margin: "0 0 5rem",
                        textTransform: "uppercase",
                        maxWidth: 900,
                    }}
                >
                    Five movements.<br />Zero theatrics.
                </h2>

                <div style={{ position: "relative" }}>
                    <div
                        ref={lineRef}
                        style={{
                            position: "absolute",
                            top: "1.6rem",
                            left: "5%",
                            right: "5%",
                            height: 1,
                            background: "rgba(255,255,255,0.25)",
                        }}
                        className="hidden md:block"
                    />
                    <div
                        ref={dotRef}
                        className="hidden md:block"
                        style={{
                            position: "absolute",
                            top: "calc(1.6rem - 4px)",
                            left: `calc(5% + ${(active / (PROCESS.length - 1)) * 90}%)`,
                            width: 9,
                            height: 9,
                            background: "#fff",
                            borderRadius: "50%",
                            transition: "left 0.6s cubic-bezier(0.25,0,0,1)",
                            boxShadow: "0 0 0 6px rgba(255,255,255,0.1)",
                        }}
                    />

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                            gap: "2rem",
                        }}
                    >
                        {PROCESS.map((p, i) => (
                            <div
                                key={p.n}
                                ref={(el) => (stepsRef.current[i] = el)}
                                data-testid={`process-step-${i}`}
                                className={`process-step ${active === i ? "active" : ""}`}
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "0.6rem",
                                }}
                            >
                                <div
                                    style={{
                                        width: 13,
                                        height: 13,
                                        background: active === i ? "#fff" : "transparent",
                                        border: "1px solid #fff",
                                        borderRadius: "50%",
                                        marginBottom: "0.8rem",
                                        transition: "background 0.4s ease",
                                    }}
                                />
                                <span
                                    style={{
                                        fontFamily: "var(--font-mono)",
                                        fontSize: "0.7rem",
                                        letterSpacing: "0.3em",
                                        color: "rgba(255,255,255,0.5)",
                                    }}
                                >
                                    {p.n}
                                </span>
                                <span
                                    className="process-step-name"
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        fontWeight: 900,
                                        fontSize: "1.4rem",
                                        letterSpacing: "-0.02em",
                                        textTransform: "uppercase",
                                        display: "inline-block",
                                        alignSelf: "flex-start",
                                        transition: "all 0.3s ease",
                                    }}
                                >
                                    {p.title}
                                </span>
                                <p
                                    style={{
                                        fontFamily: "var(--font-body)",
                                        fontSize: "0.9rem",
                                        lineHeight: 1.6,
                                        color: "rgba(255,255,255,0.6)",
                                        margin: 0,
                                    }}
                                >
                                    {p.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
