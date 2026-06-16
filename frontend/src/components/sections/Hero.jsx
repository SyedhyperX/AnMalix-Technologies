import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsapSetup";
import SectionLabel from "../ui-anmalix/SectionLabel";

export default function Hero() {
    const wordRefs = useRef([]);
    const subRefs = useRef([]);
    const bodyRef = useRef(null);
    const ghostRef = useRef(null);
    const ctaRef = useRef(null);
    const letterRefs = useRef([]);

    useEffect(() => {
        const tl = gsap.timeline({ delay: 0.2 });

        tl.fromTo(
            wordRefs.current.filter(Boolean),
            { yPercent: 110, opacity: 0 },
            {
                yPercent: 0,
                opacity: 1,
                duration: 1.1,
                stagger: 0.08,
                ease: "expo.out",
            },
        )
            .fromTo(
                subRefs.current.filter(Boolean),
                { yPercent: 110, opacity: 0 },
                {
                    yPercent: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.07,
                    ease: "expo.out",
                },
                "-=0.7",
            )
            .fromTo(
                bodyRef.current,
                { opacity: 0, y: 12 },
                { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
                "-=0.6",
            )
            .fromTo(
                ctaRef.current,
                { opacity: 0, y: 16 },
                { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
                "-=0.55",
            );

        // Kinetic ghost text on mouse move
        const ghostLetters = letterRefs.current.filter(Boolean);
        const moves = ghostLetters.map((el, i) =>
            gsap.quickTo(el, "x", { duration: 1 + i * 0.05, ease: "power3" }),
        );
        const movesY = ghostLetters.map((el, i) =>
            gsap.quickTo(el, "y", { duration: 1 + i * 0.05, ease: "power3" }),
        );
        const onMove = (e) => {
            const cx = window.innerWidth / 2;
            const cy = window.innerHeight / 2;
            const dx = (e.clientX - cx) / cx;
            const dy = (e.clientY - cy) / cy;
            ghostLetters.forEach((_, i) => {
                const amp = 12 + i * 4;
                moves[i](dx * amp);
                movesY[i](dy * amp);
            });
        };
        window.addEventListener("mousemove", onMove);

        // Scroll: ghost text expands tracking + fades
        const st = ScrollTrigger.create({
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
            onUpdate: (self) => {
                if (ghostRef.current) {
                    const p = self.progress;
                    ghostRef.current.style.letterSpacing = `${-0.05 + p * 0.4}em`;
                    ghostRef.current.style.opacity = `${0.04 - p * 0.04}`;
                }
            },
        });

        return () => {
            window.removeEventListener("mousemove", onMove);
            st.kill();
        };
    }, []);

    return (
        <section
            id="hero"
            data-testid="hero-section"
            style={{
                minHeight: "100vh",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: "9rem 2rem 5rem",
                overflow: "hidden",
                zIndex: 3,
            }}
        >
            {/* Ghost kinetic ANMALIX */}
            <div
                ref={ghostRef}
                aria-hidden="true"
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    fontFamily: "var(--font-display)",
                    fontWeight: 900,
                    fontSize: "clamp(8rem, 26vw, 24rem)",
                    color: "#fff",
                    opacity: 0.04,
                    letterSpacing: "-0.05em",
                    lineHeight: 1,
                    pointerEvents: "none",
                    whiteSpace: "nowrap",
                    zIndex: 0,
                    userSelect: "none",
                }}
            >
                {"ANMALIX".split("").map((c, i) => (
                    <span
                        key={i}
                        ref={(el) => (letterRefs.current[i] = el)}
                        style={{ display: "inline-block", willChange: "transform" }}
                    >
                        {c}
                    </span>
                ))}
            </div>

            <div
                style={{
                    maxWidth: 1400,
                    margin: "0 auto",
                    width: "100%",
                    position: "relative",
                    zIndex: 1,
                }}
            >
                <SectionLabel testId="hero-label">
                    AI-FIRST SOFTWARE ENGINEERING
                </SectionLabel>

                <h1
                    data-testid="hero-headline"
                    style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 900,
                        fontSize: "clamp(3.5rem, 10vw, 9rem)",
                        letterSpacing: "-0.05em",
                        lineHeight: 0.92,
                        margin: "0 0 0.5rem",
                        textTransform: "uppercase",
                    }}
                >
                    {["Engineering", "Intelligence."].map((word, i) => (
                        <span
                            key={i}
                            style={{
                                overflow: "hidden",
                                display: "inline-block",
                                paddingBottom: "0.05em",
                                marginRight: i === 0 ? "0.25em" : 0,
                            }}
                        >
                            <span
                                ref={(el) => (wordRefs.current[i] = el)}
                                style={{ display: "inline-block" }}
                            >
                                {word}
                            </span>
                        </span>
                    ))}
                </h1>

                <h2
                    data-testid="hero-subheadline"
                    style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 900,
                        fontSize: "clamp(2.5rem, 7vw, 6rem)",
                        letterSpacing: "-0.04em",
                        lineHeight: 0.95,
                        margin: "0 0 2.5rem",
                        textTransform: "uppercase",
                        color: "rgba(255,255,255,0.45)",
                    }}
                >
                    {["Building", "Tomorrow."].map((word, i) => (
                        <span
                            key={i}
                            style={{
                                overflow: "hidden",
                                display: "inline-block",
                                paddingBottom: "0.05em",
                                marginRight: i === 0 ? "0.25em" : 0,
                            }}
                        >
                            <span
                                ref={(el) => (subRefs.current[i] = el)}
                                style={{ display: "inline-block" }}
                            >
                                {word}
                            </span>
                        </span>
                    ))}
                </h2>

                <p
                    ref={bodyRef}
                    data-testid="hero-tagline"
                    style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.78rem",
                        letterSpacing: "0.28em",
                        textTransform: "uppercase",
                        color: "rgba(255,255,255,0.55)",
                        margin: "0 0 3rem",
                        maxWidth: 680,
                        lineHeight: 2,
                    }}
                >
                    AI SOLUTIONS · SOFTWARE DEVELOPMENT · CYBERSECURITY · AUTOMATION
                </p>

                <div ref={ctaRef} style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                    <a
                        href="#projects"
                        data-testid="hero-cta-primary"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.8rem",
                            padding: "1.15rem 2rem",
                            background: "#fff",
                            color: "#000",
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.7rem",
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                            textDecoration: "none",
                            fontWeight: 600,
                            border: "1px solid #fff",
                            transition: "all 0.3s cubic-bezier(0.25,0,0,1)",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.color = "#fff";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = "#fff";
                            e.currentTarget.style.color = "#000";
                        }}
                    >
                        Start a Project <span aria-hidden="true">→</span>
                    </a>

                    <a
                        href="#services"
                        data-testid="hero-cta-secondary"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.8rem",
                            padding: "1.15rem 2rem",
                            background: "transparent",
                            color: "#fff",
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.7rem",
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                            textDecoration: "none",
                            fontWeight: 500,
                            border: "1px solid rgba(255,255,255,0.4)",
                            transition: "all 0.3s cubic-bezier(0.25,0,0,1)",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = "#fff";
                            e.currentTarget.style.color = "#000";
                            e.currentTarget.style.borderColor = "#fff";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.color = "#fff";
                            e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)";
                        }}
                    >
                        Explore Our Work
                    </a>
                </div>
            </div>

            {/* scroll indicator */}
            <div
                style={{
                    position: "absolute",
                    bottom: "2.5rem",
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "0.8rem",
                    zIndex: 2,
                }}
            >
                <span
                    style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.6rem",
                        letterSpacing: "0.4em",
                        color: "rgba(255,255,255,0.55)",
                    }}
                >
                    SCROLL
                </span>
                <span
                    className="scroll-line"
                    style={{
                        width: 1,
                        height: 56,
                        background: "#fff",
                        display: "block",
                    }}
                />
            </div>
        </section>
    );
}
