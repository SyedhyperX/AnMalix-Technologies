import { useEffect, useRef } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { gsap, ScrollTrigger } from "../../lib/gsapSetup";
import GhostNumber from "../ui-anmalix/GhostNumber";
import SectionLabel from "../ui-anmalix/SectionLabel";
import { PROJECTS } from "../../data/content";

export default function Projects() {
    const cardsRef = useRef([]);

    useEffect(() => {
        cardsRef.current.filter(Boolean).forEach((card) => {
            gsap.fromTo(
                card,
                { opacity: 0, y: 80 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%",
                    },
                },
            );
        });
    }, []);

    return (
        <section
            id="projects"
            data-testid="projects-section"
            style={{
                position: "relative",
                padding: "8rem 2rem",
                zIndex: 3,
            }}
        >
            <GhostNumber number="03" />

            <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                        flexWrap: "wrap",
                        gap: "2rem",
                        marginBottom: "4rem",
                    }}
                >
                    <div>
                        <SectionLabel testId="projects-label">— SELECTED WORK</SectionLabel>
                        <h2
                            style={{
                                fontFamily: "var(--font-display)",
                                fontWeight: 900,
                                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                                letterSpacing: "-0.04em",
                                lineHeight: 1,
                                margin: 0,
                                textTransform: "uppercase",
                            }}
                        >
                            Recent<br />deployments.
                        </h2>
                    </div>
                    <span
                        style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.7rem",
                            letterSpacing: "0.3em",
                            color: "rgba(255,255,255,0.55)",
                            textTransform: "uppercase",
                        }}
                    >
                        {PROJECTS.length} / {String(PROJECTS.length).padStart(2, "0")} CASES
                    </span>
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                        gap: "2rem",
                    }}
                >
                    {PROJECTS.map((p, i) => (
                        <article
                            key={p.title}
                            ref={(el) => (cardsRef.current[i] = el)}
                            data-testid={`project-card-${i}`}
                            style={{
                                border: "1px solid rgba(255,255,255,0.12)",
                                background: "#0a0a0a",
                                overflow: "hidden",
                                position: "relative",
                                transition: "border-color 0.4s cubic-bezier(0.25,0,0,1)",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = "rgba(255,255,255,0.5)";
                                const img = e.currentTarget.querySelector("img");
                                if (img) {
                                    img.style.transform = "scale(1.04)";
                                    img.style.filter = "grayscale(60%)";
                                }
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                                const img = e.currentTarget.querySelector("img");
                                if (img) {
                                    img.style.transform = "scale(1)";
                                    img.style.filter = "grayscale(100%)";
                                }
                            }}
                        >
                            <div
                                style={{
                                    aspectRatio: "16/10",
                                    overflow: "hidden",
                                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                                }}
                            >
                                <img
                                    src={p.image}
                                    alt={p.title}
                                    loading="lazy"
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        filter: "grayscale(100%)",
                                        transition: "all 0.7s cubic-bezier(0.25,0,0,1)",
                                    }}
                                />
                            </div>

                            <div style={{ padding: "clamp(1.25rem, 2.5vw, 2rem)" }}>
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "flex-start",
                                        marginBottom: "1rem",
                                    }}
                                >
                                    <h3
                                        style={{
                                            fontFamily: "var(--font-display)",
                                            fontWeight: 900,
                                            fontSize: "clamp(1.2rem, 3.5vw, 1.65rem)",
                                            letterSpacing: "-0.02em",
                                            margin: 0,
                                            textTransform: "uppercase",
                                            lineHeight: 1,
                                        }}
                                    >
                                        {p.title}
                                    </h3>
                                    <span
                                        style={{
                                            fontFamily: "var(--font-mono)",
                                            fontSize: "0.65rem",
                                            letterSpacing: "0.3em",
                                            color: "rgba(255,255,255,0.5)",
                                        }}
                                    >
                                        0{i + 1}
                                    </span>
                                </div>

                                <p
                                    style={{
                                        fontFamily: "var(--font-body)",
                                                                fontSize: "clamp(0.85rem, 2vw, 0.95rem)",
                                        lineHeight: 1.7,
                                        color: "rgba(255,255,255,0.7)",
                                        margin: "0 0 1.5rem",
                                        overflowWrap: "break-word",
                                    }}
                                >
                                    {p.desc}
                                </p>

                                <div
                                    style={{
                                        display: "flex",
                                        gap: "0.4rem",
                                        flexWrap: "wrap",
                                        marginBottom: "1.5rem",
                                    }}
                                >
                                    {p.tags.map((t) => (
                                        <span
                                            key={t}
                                            style={{
                                                fontFamily: "var(--font-mono)",
                                                fontSize: "0.6rem",
                                                letterSpacing: "0.2em",
                                                padding: "0.3rem 0.6rem",
                                                border: "1px solid rgba(255,255,255,0.2)",
                                                color: "rgba(255,255,255,0.7)",
                                            }}
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div
                                    style={{
                                        display: "flex",
                                        gap: "1.5rem",
                                        paddingTop: "1.5rem",
                                        borderTop: "1px solid rgba(255,255,255,0.08)",
                                    }}
                                >
                                    <a
                                        href={p.link}
                                        data-testid={`project-link-${i}`}
                                        className="underline-reveal"
                                        style={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: "0.4rem",
                                            fontFamily: "var(--font-mono)",
                                            fontSize: "0.7rem",
                                            letterSpacing: "0.25em",
                                            textTransform: "uppercase",
                                            color: "#fff",
                                            textDecoration: "none",
                                        }}
                                    >
                                        Live <ArrowUpRight size={14} strokeWidth={1.5} />
                                    </a>
                                    <a
                                        href={p.github}
                                        data-testid={`project-github-${i}`}
                                        className="underline-reveal"
                                        style={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: "0.4rem",
                                            fontFamily: "var(--font-mono)",
                                            fontSize: "0.7rem",
                                            letterSpacing: "0.25em",
                                            textTransform: "uppercase",
                                            color: "rgba(255,255,255,0.7)",
                                            textDecoration: "none",
                                        }}
                                    >
                                        <Github size={14} strokeWidth={1.5} /> Source
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
