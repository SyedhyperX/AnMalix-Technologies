import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsapSetup";
import GhostNumber from "../ui-anmalix/GhostNumber";
import SectionLabel from "../ui-anmalix/SectionLabel";
import { TECH_NODES } from "../../data/content";

export default function TechEcosystem() {
    const svgRef = useRef(null);
    const pathRefs = useRef([]);
    const dotRefs = useRef([]);

    useEffect(() => {
        const paths = pathRefs.current.filter(Boolean);
        paths.forEach((path, i) => {
            const len = path.getTotalLength();
            path.style.strokeDasharray = len;
            path.style.strokeDashoffset = len;
            gsap.to(path, {
                strokeDashoffset: 0,
                duration: 1.6,
                ease: "power2.inOut",
                scrollTrigger: {
                    trigger: svgRef.current,
                    start: "top 75%",
                },
                delay: i * 0.12,
            });
        });

        // travelling dots animation
        const dots = dotRefs.current.filter(Boolean);
        dots.forEach((dot, i) => {
            gsap.fromTo(
                dot,
                { opacity: 0 },
                {
                    opacity: 1,
                    duration: 0.4,
                    delay: 2 + i * 0.2,
                    scrollTrigger: {
                        trigger: svgRef.current,
                        start: "top 75%",
                    },
                },
            );
        });
    }, []);

    // satellite node positions (around center 450,250)
    const cx = 450,
        cy = 250;
    const radius = 200;
    const nodes = TECH_NODES.map((label, i) => {
        const angle = (i / TECH_NODES.length) * Math.PI * 2 - Math.PI / 2;
        return {
            label,
            x: cx + Math.cos(angle) * radius,
            y: cy + Math.sin(angle) * radius,
        };
    });

    return (
        <section
            id="tech"
            data-testid="tech-section"
            className="tech-section"
            style={{
                position: "relative",
                padding: "8rem 2rem",
                zIndex: 3,
            }}
        >
            <GhostNumber number="02" align="right" />

            <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
                <SectionLabel testId="tech-label">— TECH ECOSYSTEM</SectionLabel>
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
                    One core.<br />Six disciplines.
                </h2>

                <div
                    className="tech-svg-container"
                    style={{
                        border: "1px solid rgba(255,255,255,0.08)",
                        background: "#0a0a0a",
                        padding: "2rem",
                        position: "relative",
                        overflow: "hidden",
                    }}
                >
                    <svg
                        ref={svgRef}
                        viewBox="0 0 900 500"
                        style={{ width: "100%", height: "auto", display: "block" }}
                        data-testid="tech-svg"
                    >
                        {/* Connecting lines */}
                        {nodes.map((n, i) => (
                            <path
                                key={i}
                                ref={(el) => (pathRefs.current[i] = el)}
                                d={`M ${cx} ${cy} L ${n.x} ${n.y}`}
                                stroke="rgba(255,255,255,0.45)"
                                strokeWidth="1.5"
                                fill="none"
                            />
                        ))}

                        {/* travelling dots */}
                        {nodes.map((n, i) => (
                            <circle
                                key={`dot-${i}`}
                                ref={(el) => (dotRefs.current[i] = el)}
                                                                r="4"
                                fill="#fff"
                                style={{ opacity: 0 }}
                            >
                                <animateMotion
                                    dur={`${3 + i * 0.3}s`}
                                    repeatCount="indefinite"
                                    path={`M 0 0 L ${n.x - cx} ${n.y - cy}`}
                                />
                                <animate
                                    attributeName="opacity"
                                    values="0;1;1;0"
                                    dur={`${3 + i * 0.3}s`}
                                    repeatCount="indefinite"
                                />
                                <animateTransform
                                    attributeName="transform"
                                    type="translate"
                                    values={`${cx} ${cy}; ${cx} ${cy}`}
                                    dur="1s"
                                    fill="freeze"
                                />
                            </circle>
                        ))}

                        {/* Center node */}
                        <g>
                            <circle cx={cx} cy={cy} r="70" fill="none" stroke="#fff" strokeWidth="1.5" className="pulse-ring" style={{ transformOrigin: `${cx}px ${cy}px` }} />
                            <circle cx={cx} cy={cy} r="45" fill="#fff" />
                            <text
                                x={cx}
                                y={cy - 4}
                                textAnchor="middle"
                                fill="#000"
                                fontFamily="var(--font-display)"
                                fontWeight="900"
                                fontSize="13"
                                letterSpacing="0.05em"
                            >
                                ANMALIX
                            </text>
                            <text
                                x={cx}
                                y={cy + 13}
                                textAnchor="middle"
                                fill="#000"
                                fontFamily="var(--font-mono)"
                                fontSize="8"
                                letterSpacing="0.3em"
                            >
                                AI CORE
                            </text>
                        </g>

                        {/* Satellite nodes */}
                        {nodes.map((n, i) => (
                            <g key={`n-${i}`} data-testid={`tech-node-${i}`}>
                                <circle cx={n.x} cy={n.y} r="7" fill="#fff" />
                                <circle
                                    cx={n.x}
                                    cy={n.y}
                                    r="17"
                                    fill="none"
                                    stroke="rgba(255,255,255,0.3)"
                                    strokeWidth="1.5"
                                />
                                <text
                                    x={n.x}
                                    y={
                                        n.y < cy
                                            ? n.y - 26
                                            : n.y > cy + 30
                                            ? n.y + 34
                                            : n.y + 4
                                    }
                                    textAnchor="middle"
                                    fill="#fff"
                                    fontFamily="var(--font-mono)"
                                    fontSize="10"
                                    letterSpacing="0.2em"
                                    style={{ textTransform: "uppercase" }}
                                >
                                    {n.label}
                                </text>
                            </g>
                        ))}
                    </svg>
                </div>
            </div>
        </section>
    );
}
