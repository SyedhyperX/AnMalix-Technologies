import { Github, Linkedin, Twitter, Instagram } from "lucide-react";
import { NAV_LINKS } from "../../data/content";

export default function Footer() {
    return (
        <footer
            data-testid="footer"
            style={{
                borderTop: "1px solid rgba(255,255,255,0.1)",
                padding: "4rem 2rem 2rem",
                position: "relative",
                zIndex: 3,
                background: "#000",
            }}
        >
            <div
                style={{
                    maxWidth: 1400,
                    margin: "0 auto",
                    display: "grid",
                    gridTemplateColumns: "1fr",
                    gap: "3rem",
                }}
                className="md:grid-cols-3"
            >
                <div>
                    <div
                        style={{
                            fontFamily: "var(--font-display)",
                            fontWeight: 900,
                            fontSize: "clamp(2.5rem,5vw,4rem)",
                            letterSpacing: "-0.04em",
                            lineHeight: 0.95,
                            marginBottom: "1rem",
                        }}
                    >
                        ANMALIX
                    </div>
                    <p
                        style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.7rem",
                            letterSpacing: "0.25em",
                            textTransform: "uppercase",
                            color: "rgba(255,255,255,0.55)",
                            maxWidth: 320,
                            lineHeight: 1.9,
                        }}
                    >
                        AI-First Software Engineering — Built to feel like a statement, not a template.
                    </p>
                </div>

                <div>
                    <div
                        style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.65rem",
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                            color: "rgba(255,255,255,0.4)",
                            marginBottom: "1.5rem",
                        }}
                    >
                        — NAVIGATE
                    </div>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                        {NAV_LINKS.map((l) => (
                            <li key={l.href}>
                                <a
                                    href={l.href}
                                    data-testid={`footer-link-${l.label.toLowerCase()}`}
                                    className="underline-reveal"
                                    style={{
                                        fontFamily: "var(--font-body)",
                                        fontSize: "1rem",
                                        color: "#fff",
                                        textDecoration: "none",
                                    }}
                                >
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <div
                        style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.65rem",
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                            color: "rgba(255,255,255,0.4)",
                            marginBottom: "1.5rem",
                        }}
                    >
                        — ELSEWHERE
                    </div>
                    <div style={{ display: "flex", gap: "1rem" }}>
                        {[
                            { Icon: Linkedin, label: "linkedin" },
                            { Icon: Github, label: "github" },
                            { Icon: Twitter, label: "twitter" },
                            { Icon: Instagram, label: "instagram" },
                        ].map(({ Icon, label }) => (
                            <a
                                key={label}
                                href="#"
                                aria-label={label}
                                data-testid={`footer-social-${label}`}
                                style={{
                                    width: 40,
                                    height: 40,
                                    border: "1px solid rgba(255,255,255,0.15)",
                                    display: "inline-flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#fff",
                                    transition: "all 0.3s cubic-bezier(0.25,0,0,1)",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = "#fff";
                                    e.currentTarget.style.color = "#000";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = "transparent";
                                    e.currentTarget.style.color = "#fff";
                                }}
                            >
                                <Icon size={16} strokeWidth={1.5} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div
                style={{
                    maxWidth: 1400,
                    margin: "3rem auto 0",
                    paddingTop: "2rem",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    gap: "1rem",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.4)",
                }}
            >
                <span>© 2026 ANMALIX TECHNOLOGIES — ALL RIGHTS RESERVED</span>
                <span>BUILT IN PURE BLACK & WHITE</span>
            </div>
        </footer>
    );
}
