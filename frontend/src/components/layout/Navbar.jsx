import { useEffect, useState } from "react";
import { NAV_LINKS } from "../../data/content";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            data-testid="navbar"
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                padding: "1.25rem 2rem",
                background: scrolled ? "rgba(0,0,0,0.85)" : "transparent",
                backdropFilter: scrolled ? "blur(12px)" : "none",
                borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "1px solid transparent",
                transition: "all 0.4s cubic-bezier(0.25,0,0,1)",
            }}
        >
            <nav
                style={{
                    maxWidth: 1400,
                    margin: "0 auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <a
                    href="#hero"
                    data-testid="nav-logo"
                    style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 900,
                        fontSize: "1.05rem",
                        letterSpacing: "-0.02em",
                        color: "#fff",
                        textDecoration: "none",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.6rem",
                    }}
                >
                    <span
                        style={{
                            width: 8,
                            height: 8,
                            background: "#fff",
                            display: "inline-block",
                        }}
                    />
                    ANMALIX
                </a>

                <ul
                    className="hidden md:flex"
                    style={{
                        listStyle: "none",
                        gap: "2.5rem",
                        margin: 0,
                        padding: 0,
                        alignItems: "center",
                    }}
                >
                    {NAV_LINKS.map((l) => (
                        <li key={l.href}>
                            <a
                                href={l.href}
                                data-testid={`nav-link-${l.label.toLowerCase()}`}
                                className="underline-reveal"
                                style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: "0.7rem",
                                    letterSpacing: "0.3em",
                                    textTransform: "uppercase",
                                    color: "#fff",
                                    textDecoration: "none",
                                }}
                            >
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <a
                    href="#contact"
                    data-testid="nav-cta"
                    className="hidden md:inline-flex"
                    style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.65rem",
                        letterSpacing: "0.3em",
                        textTransform: "uppercase",
                        color: "#000",
                        background: "#fff",
                        padding: "0.85rem 1.4rem",
                        textDecoration: "none",
                        fontWeight: 600,
                        transition: "all 0.3s cubic-bezier(0.25,0,0,1)",
                        border: "1px solid #fff",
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
                    Start →
                </a>

                <button
                    data-testid="nav-toggle"
                    onClick={() => setOpen(!open)}
                    className="md:hidden"
                    aria-label="Toggle menu"
                    style={{
                        background: "transparent",
                        border: "1px solid rgba(255,255,255,0.2)",
                        color: "#fff",
                        padding: "0.5rem 0.8rem",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.7rem",
                        letterSpacing: "0.2em",
                    }}
                >
                    {open ? "CLOSE" : "MENU"}
                </button>
            </nav>

            {open && (
                <div
                    className="md:hidden"
                    style={{
                        marginTop: "1rem",
                        padding: "1rem 2rem",
                        borderTop: "1px solid rgba(255,255,255,0.08)",
                    }}
                >
                    {NAV_LINKS.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            data-testid={`nav-link-mobile-${l.label.toLowerCase()}`}
                            onClick={() => setOpen(false)}
                            style={{
                                display: "block",
                                padding: "0.8rem 0",
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.8rem",
                                letterSpacing: "0.3em",
                                textTransform: "uppercase",
                                color: "#fff",
                                textDecoration: "none",
                                borderBottom: "1px solid rgba(255,255,255,0.06)",
                            }}
                        >
                            {l.label}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );
}
