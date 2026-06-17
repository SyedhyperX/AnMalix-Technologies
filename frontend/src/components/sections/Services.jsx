import { useEffect, useRef } from "react";
import {
    Brain,
    LayoutDashboard,
    Smartphone,
    ShieldCheck,
    Cloud,
    Workflow,
    ArrowUpRight,
} from "lucide-react";
import { gsap, ScrollTrigger } from "../../lib/gsapSetup";
import GhostNumber from "../ui-anmalix/GhostNumber";
import SectionLabel from "../ui-anmalix/SectionLabel";
import ScrambleText from "../ui-anmalix/ScrambleText";
import { SERVICES } from "../../data/content";

const ICONS = [Brain, LayoutDashboard, Smartphone, ShieldCheck, Cloud, Workflow];

export default function Services() {
    const cardsRef = useRef([]);
    const scrambleRefs = useRef([]);

    useEffect(() => {
        const isMobile = window.innerWidth < 768;
        const cards = cardsRef.current.filter(Boolean);
        cards.forEach((card, i) => {
            gsap.fromTo(
                card,
                { opacity: 0, y: 60 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    delay: (i % 3) * 0.07,
                    scrollTrigger: {
                        trigger: card,
                        start: "top 88%",
                    },
                },
            );

            if (isMobile) {
                ScrollTrigger.create({
                    trigger: card,
                    start: "top 85%",
                    onEnter: () => {
                        card.classList.add("invert-active");
                        const el = scrambleRefs.current[i];
                        if (el) {
                            const text = el.getAttribute("data-text");
                            if (text) scrambleText(el, text);
                        }
                    },
                });
            }
        });
    }, []);

    function scrambleText(el, text) {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
        let iteration = 0;
        const step = () => {
            el.innerText = text
                .split("")
                .map((char, j) => {
                    if (char === " ") return " ";
                    if (j < iteration) return char;
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join("");
            if (iteration < text.length) {
                iteration += 1 / 2;
                requestAnimationFrame(step);
            } else {
                el.innerText = text;
            }
        };
        requestAnimationFrame(step);
    }

    return (
        <section
            id="services"
            data-testid="services-section"
            style={{
                position: "relative",
                padding: "8rem 2rem",
                zIndex: 3,
            }}
        >
            <GhostNumber number="01" />

            <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
                <SectionLabel testId="services-label">— WHAT WE BUILD</SectionLabel>

                <h2
                    style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 900,
                        fontSize: "clamp(2.5rem, 6vw, 5rem)",
                        letterSpacing: "-0.04em",
                        lineHeight: 1,
                        margin: "0 0 4rem",
                        textTransform: "uppercase",
                        maxWidth: 900,
                    }}
                >
                    Services engineered<br />for the next decade.
                </h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                        gap: "1px",
                        background: "rgba(255,255,255,0.08)",
                        border: "1px solid rgba(255,255,255,0.08)",
                    }}
                >
                    {SERVICES.map((s, i) => {
                        const Icon = ICONS[i];
                        return (
                            <article
                                key={s.n}
                                ref={(el) => (cardsRef.current[i] = el)}
                                data-testid={`service-card-${i}`}
                                className="invert-card"
                                style={{
                                    padding: "clamp(2rem, 3vw, 3rem) clamp(1.25rem, 3vw, 2.5rem)",
                                    minHeight: 360,
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    position: "relative",
                                    cursor: "none",
                                }}
                            >
                                <div>
                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "flex-start",
                                            marginBottom: "3rem",
                                        }}
                                    >
                                        <Icon
                                            className="invert-card-icon"
                                            size={32}
                                            strokeWidth={1.4}
                                        />
                                        <span
                                            style={{
                                                fontFamily: "var(--font-mono)",
                                                fontSize: "0.7rem",
                                                letterSpacing: "0.3em",
                                                opacity: 0.5,
                                            }}
                                        >
                                            {s.n}
                                        </span>
                                    </div>
                                    <h3
                                        style={{
                                            fontFamily: "var(--font-display)",
                                            fontWeight: 900,
                                            fontSize: "clamp(1.35rem, 3.5vw, 1.85rem)",
                                            letterSpacing: "-0.02em",
                                            lineHeight: 1.05,
                                            margin: "0 0 1rem",
                                            textTransform: "uppercase",
                                            overflowWrap: "break-word",
                                        }}
                                    >
                                        <ScrambleText
                                            text={s.title}
                                            refProp={(el) => (scrambleRefs.current[i] = el)}
                                        />
                                    </h3>
                                    <p
                                        style={{
                                            fontFamily: "var(--font-body)",
                                            fontSize: "0.95rem",
                                            lineHeight: 1.7,
                                            opacity: 0.7,
                                            margin: 0,
                                            maxWidth: "min(320px, 100%)",
                                        }}
                                    >
                                        {s.desc}
                                    </p>
                                </div>

                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        marginTop: "2rem",
                                    }}
                                >
                                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                                        {s.tags.map((t) => (
                                            <span
                                                key={t}
                                                style={{
                                                    fontFamily: "var(--font-mono)",
                                                    fontSize: "0.6rem",
                                                    letterSpacing: "0.2em",
                                                    padding: "0.3rem 0.6rem",
                                                    border: "1px solid currentColor",
                                                    opacity: 0.7,
                                                }}
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                    <span className="invert-card-arrow">
                                        <ArrowUpRight size={28} strokeWidth={1.5} />
                                    </span>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
