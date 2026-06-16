import { Check } from "lucide-react";
import GhostNumber from "../ui-anmalix/GhostNumber";
import SectionLabel from "../ui-anmalix/SectionLabel";
import AnimatedCounter from "../ui-anmalix/AnimatedCounter";
import { STATS, FEATURES } from "../../data/content";

export default function Stats() {
    return (
        <section
            id="stats"
            data-testid="stats-section"
            style={{
                position: "relative",
                padding: "8rem 2rem",
                zIndex: 3,
            }}
        >
            <GhostNumber number="04" align="right" />

            <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
                <SectionLabel testId="stats-label">— BY THE NUMBERS</SectionLabel>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                        marginBottom: "5rem",
                    }}
                >
                    {STATS.map((s, i) => (
                        <div
                            key={s.label}
                            data-testid={`stat-${i}`}
                            style={{
                                padding: "2rem 1.5rem",
                                borderLeft:
                                    i === 0 ? "none" : "1px solid rgba(255,255,255,0.1)",
                            }}
                        >
                            <div
                                style={{
                                    fontFamily: "var(--font-display)",
                                    fontWeight: 900,
                                    fontSize: "clamp(3rem, 6vw, 5.5rem)",
                                    letterSpacing: "-0.04em",
                                    lineHeight: 1,
                                    color: "#fff",
                                    marginBottom: "1rem",
                                }}
                            >
                                <AnimatedCounter
                                    value={s.value}
                                    suffix={s.suffix}
                                    decimals={s.decimals || 0}
                                    testId={`stat-counter-${i}`}
                                />
                            </div>
                            <div
                                style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: "0.7rem",
                                    letterSpacing: "0.3em",
                                    textTransform: "uppercase",
                                    color: "rgba(255,255,255,0.55)",
                                }}
                            >
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                        gap: "1.5rem",
                        paddingTop: "3rem",
                        borderTop: "1px solid rgba(255,255,255,0.1)",
                    }}
                >
                    {FEATURES.map((f, i) => (
                        <div
                            key={f}
                            data-testid={`feature-${i}`}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.8rem",
                            }}
                        >
                            <Check size={20} strokeWidth={2.5} />
                            <span
                                style={{
                                    fontFamily: "var(--font-display)",
                                    fontWeight: 700,
                                    fontSize: "1.05rem",
                                    letterSpacing: "-0.01em",
                                }}
                            >
                                {f}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
