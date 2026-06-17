import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsapSetup";
import GhostNumber from "../ui-anmalix/GhostNumber";
import SectionLabel from "../ui-anmalix/SectionLabel";

const QUOTE_WORDS = [
    "We", "don't", "build", "software.",
    { text: "We", bold: false },
    { text: "build", bold: true, underline: true },
    { text: "instruments", bold: true, underline: true },
    "for", "companies", "that", "intend",
    "to", { text: "outlive", bold: true, underline: true }, "the", "decade.",
];

export default function FounderVision() {
    const wordsRef = useRef([]);

    useEffect(() => {
        gsap.fromTo(
            wordsRef.current.filter(Boolean),
            { yPercent: 110, opacity: 0 },
            {
                yPercent: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.06,
                ease: "expo.out",
                scrollTrigger: {
                    trigger: "#vision",
                    start: "top 70%",
                },
            },
        );
    }, []);

    return (
        <section
            id="vision"
            data-testid="vision-section"
            style={{
                position: "relative",
                padding: "10rem 2rem",
                zIndex: 3,
                minHeight: "80vh",
                display: "flex",
                alignItems: "center",
            }}
        >
            <GhostNumber number="06" align="right" />

            <div
                style={{
                    maxWidth: 1100,
                    margin: "0 auto",
                    position: "relative",
                    zIndex: 1,
                    textAlign: "center",
                    width: "100%",
                }}
            >
                <SectionLabel testId="vision-label">— FOUNDER VISION</SectionLabel>

                <blockquote
                    data-testid="vision-quote"
                    style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 900,
                        fontSize: "clamp(1.25rem, 5vw, 4.25rem)",
                        letterSpacing: "-0.03em",
                        lineHeight: 1.1,
                        margin: "0 0 3rem",
                        textTransform: "uppercase",
                        overflowWrap: "break-word",
                    }}
                >
                    {QUOTE_WORDS.map((w, i) => {
                        const text = typeof w === "string" ? w : w.text;
                        const underline = typeof w === "object" && w.underline;
                        return (
                            <span
                                key={i}
                                style={{
                                    overflow: "hidden",
                                    display: "inline-block",
                                    paddingBottom: "0.1em",
                                    marginRight: "0.3em",
                                    verticalAlign: "bottom",
                                }}
                            >
                                <span
                                    ref={(el) => (wordsRef.current[i] = el)}
                                    style={{
                                        display: "inline-block",
                                        borderBottom: underline ? "3px solid #fff" : "none",
                                        paddingBottom: underline ? "0.05em" : 0,
                                    }}
                                >
                                    {text}
                                </span>
                            </span>
                        );
                    })}
                </blockquote>

                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "0.4rem",
                    }}
                >
                    <span
                        style={{
                            display: "block",
                            width: 60,
                            height: 1,
                            background: "rgba(255,255,255,0.4)",
                            marginBottom: "1rem",
                        }}
                    />
                    <span
                        style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.75rem",
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                            color: "#fff",
                        }}
                    >
                        Syed Anasullah Hussaini
                    </span>
                    <span
                        style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.65rem",
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                            color: "rgba(255,255,255,0.5)",
                        }}
                    >
                        Founder & Chief Executive Officer — AnMalix Technologies
                    </span>
                </div>
            </div>
        </section>
    );
}
