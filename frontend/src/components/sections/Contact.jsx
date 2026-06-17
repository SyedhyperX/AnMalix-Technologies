import { useState } from "react";
import axios from "axios";
import GhostNumber from "../ui-anmalix/GhostNumber";
import SectionLabel from "../ui-anmalix/SectionLabel";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const PROJECT_TYPES = [
    "AI / Agents",
    "Web App / SaaS",
    "Mobile App",
    "Cybersecurity",
    "Cloud Infrastructure",
    "Automation",
    "Other",
];
const BUDGET_RANGES = [
    "< $25k",
    "$25k — $75k",
    "$75k — $200k",
    "$200k — $500k",
    "$500k+",
];

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        projectType: PROJECT_TYPES[0],
        budget: BUDGET_RANGES[0],
        brief: "",
    });
    const [status, setStatus] = useState("idle"); // idle | sending | success | error

    const onChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.brief) {
            setStatus("error");
            return;
        }
        setStatus("sending");
        try {
            await axios.post(`${API}/contact`, form);
            setStatus("success");
        } catch (err) {
            setStatus("error");
        }
    };

    return (
        <section
            id="contact"
            data-testid="contact-section"
            style={{
                position: "relative",
                padding: "8rem 2rem",
                zIndex: 3,
            }}
        >
            <GhostNumber number="07" />

            <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 1 }}>
                <SectionLabel testId="contact-label">— START THE CONVERSATION</SectionLabel>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr",
                        gap: "5rem",
                    }}
                    className="lg:grid-cols-2"
                >
                    <div>
                        <h2
                            style={{
                                fontFamily: "var(--font-display)",
                                fontWeight: 900,
                                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                                letterSpacing: "-0.04em",
                                lineHeight: 1,
                                margin: "0 0 3rem",
                                textTransform: "uppercase",
                            }}
                        >
                            Let's build<br />something<br />unforgiving.
                        </h2>

                        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                            <div>
                                <div
                                    style={{
                                        fontFamily: "var(--font-mono)",
                                        fontSize: "0.65rem",
                                        letterSpacing: "0.3em",
                                        color: "rgba(255,255,255,0.4)",
                                        marginBottom: "0.6rem",
                                        textTransform: "uppercase",
                                    }}
                                >
                                    EMAIL
                                </div>
                                <a
                                    href="mailto:anmalixtechnologies@gmail.com"
                                    data-testid="contact-email"
                                    className="underline-reveal"
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        fontWeight: 700,
                                        fontSize: "1rem",
                                        color: "#fff",
                                        textDecoration: "none",
                                        letterSpacing: "-0.01em",
                                    }}
                                >
                                    anmalixtechnologies@gmail.com
                                </a>
                            </div>

                            <div>
                                <div
                                    style={{
                                        fontFamily: "var(--font-mono)",
                                        fontSize: "0.65rem",
                                        letterSpacing: "0.3em",
                                        color: "rgba(255,255,255,0.4)",
                                        marginBottom: "0.6rem",
                                        textTransform: "uppercase",
                                    }}
                                >
                                    HEADQUARTER
                                </div>
                                <div
                                    style={{
                                        fontFamily: "var(--font-body)",
                                        fontSize: "1rem",
                                        lineHeight: 1.8,
                                        color: "rgba(255,255,255,0.8)",
                                    }}
                                >
                                    Hyderabad, India<br />
                                </div>
                            </div>

                            <div>
                                <div
                                    style={{
                                        fontFamily: "var(--font-mono)",
                                        fontSize: "0.65rem",
                                        letterSpacing: "0.3em",
                                        color: "rgba(255,255,255,0.4)",
                                        marginBottom: "0.6rem",
                                        textTransform: "uppercase",
                                    }}
                                >
                                    VALUES
                                </div>
                                <p
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        fontWeight: 700,
                                        fontSize: "1.2rem",
                                        lineHeight: 1.5,
                                        margin: 0,
                                        color: "#fff",
                                        letterSpacing: "-0.01em",
                                    }}
                                >
                                    Restraint over noise.<br />
                                    Systems over heroes.<br />
                                    Outcomes over output.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div
                        style={{
                            border: "1px solid rgba(255,255,255,0.12)",
                            padding: "3rem",
                            background: "#0a0a0a",
                            position: "relative",
                            minHeight: 600,
                        }}
                    >
                        {status === "success" ? (
                            <div
                                data-testid="contact-success"
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "1.5rem",
                                    justifyContent: "center",
                                    height: "100%",
                                    minHeight: 540,
                                }}
                            >
                                <div
                                    style={{
                                        fontFamily: "var(--font-mono)",
                                        fontSize: "0.7rem",
                                        letterSpacing: "0.3em",
                                        color: "rgba(255,255,255,0.55)",
                                    }}
                                >
                                    TRANSMISSION COMPLETE
                                </div>
                                <h3
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        fontWeight: 900,
                                        fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                                        letterSpacing: "-0.04em",
                                        lineHeight: 0.95,
                                        margin: 0,
                                        textTransform: "uppercase",
                                    }}
                                >
                                    Message<br />sent.
                                </h3>
                                <p
                                    style={{
                                        fontFamily: "var(--font-body)",
                                        fontSize: "0.95rem",
                                        color: "rgba(255,255,255,0.7)",
                                        lineHeight: 1.7,
                                    }}
                                >
                                    Expect a response within one business day. We read every brief personally.
                                </p>
                                <button
                                    onClick={() => {
                                        setStatus("idle");
                                        setForm({
                                            name: "",
                                            email: "",
                                            projectType: PROJECT_TYPES[0],
                                            budget: BUDGET_RANGES[0],
                                            brief: "",
                                        });
                                    }}
                                    data-testid="contact-reset"
                                    style={{
                                        alignSelf: "flex-start",
                                        marginTop: "1rem",
                                        background: "transparent",
                                        border: "1px solid rgba(255,255,255,0.3)",
                                        color: "#fff",
                                        padding: "0.9rem 1.5rem",
                                        fontFamily: "var(--font-mono)",
                                        fontSize: "0.65rem",
                                        letterSpacing: "0.3em",
                                        textTransform: "uppercase",
                                    }}
                                >
                                    Send another →
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={submit} data-testid="contact-form" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                                <div>
                                    <label
                                        style={{
                                            display: "block",
                                            fontFamily: "var(--font-mono)",
                                            fontSize: "0.6rem",
                                            letterSpacing: "0.3em",
                                            color: "rgba(255,255,255,0.5)",
                                            marginBottom: "0.4rem",
                                            textTransform: "uppercase",
                                        }}
                                    >
                                        01 — NAME
                                    </label>
                                    <input
                                        data-testid="contact-name"
                                        className="terminal-input"
                                        placeholder="Your full name"
                                        value={form.name}
                                        onChange={onChange("name")}
                                        required
                                    />
                                </div>

                                <div>
                                    <label
                                        style={{
                                            display: "block",
                                            fontFamily: "var(--font-mono)",
                                            fontSize: "0.6rem",
                                            letterSpacing: "0.3em",
                                            color: "rgba(255,255,255,0.5)",
                                            marginBottom: "0.4rem",
                                            textTransform: "uppercase",
                                        }}
                                    >
                                        02 — EMAIL
                                    </label>
                                    <input
                                        data-testid="contact-email-input"
                                        type="email"
                                        className="terminal-input"
                                        placeholder="you@company.com"
                                        value={form.email}
                                        onChange={onChange("email")}
                                        required
                                    />
                                </div>

                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                                    <div>
                                        <label
                                            style={{
                                                display: "block",
                                                fontFamily: "var(--font-mono)",
                                                fontSize: "0.6rem",
                                                letterSpacing: "0.3em",
                                                color: "rgba(255,255,255,0.5)",
                                                marginBottom: "0.4rem",
                                                textTransform: "uppercase",
                                            }}
                                        >
                                            03 — TYPE
                                        </label>
                                        <select
                                            data-testid="contact-type"
                                            className="terminal-input"
                                            value={form.projectType}
                                            onChange={onChange("projectType")}
                                            style={{ appearance: "none" }}
                                        >
                                            {PROJECT_TYPES.map((p) => (
                                                <option key={p} value={p} style={{ background: "#000" }}>
                                                    {p}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label
                                            style={{
                                                display: "block",
                                                fontFamily: "var(--font-mono)",
                                                fontSize: "0.6rem",
                                                letterSpacing: "0.3em",
                                                color: "rgba(255,255,255,0.5)",
                                                marginBottom: "0.4rem",
                                                textTransform: "uppercase",
                                            }}
                                        >
                                            04 — BUDGET
                                        </label>
                                        <select
                                            data-testid="contact-budget"
                                            className="terminal-input"
                                            value={form.budget}
                                            onChange={onChange("budget")}
                                            style={{ appearance: "none" }}
                                        >
                                            {BUDGET_RANGES.map((b) => (
                                                <option key={b} value={b} style={{ background: "#000" }}>
                                                    {b}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label
                                        style={{
                                            display: "block",
                                            fontFamily: "var(--font-mono)",
                                            fontSize: "0.6rem",
                                            letterSpacing: "0.3em",
                                            color: "rgba(255,255,255,0.5)",
                                            marginBottom: "0.4rem",
                                            textTransform: "uppercase",
                                        }}
                                    >
                                        05 — BRIEF
                                    </label>
                                    <textarea
                                        data-testid="contact-brief"
                                        className="terminal-input"
                                        placeholder="Describe the system you want to ship..."
                                        value={form.brief}
                                        onChange={onChange("brief")}
                                        rows={4}
                                        required
                                        style={{ resize: "none", paddingTop: "0.5rem" }}
                                    />
                                </div>

                                {status === "error" && (
                                    <div
                                        data-testid="contact-error"
                                        style={{
                                            fontFamily: "var(--font-mono)",
                                            fontSize: "0.7rem",
                                            letterSpacing: "0.2em",
                                            color: "#fff",
                                            border: "1px solid rgba(255,255,255,0.3)",
                                            padding: "0.8rem 1rem",
                                            textTransform: "uppercase",
                                        }}
                                    >
                                        TRY AGAIN → Something failed. Check fields and retry.
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    data-testid="contact-submit"
                                    disabled={status === "sending"}
                                    style={{
                                        width: "100%",
                                        marginTop: "1rem",
                                        padding: "1.2rem 1.5rem",
                                        background: "#fff",
                                        color: "#000",
                                        border: "1px solid #fff",
                                        fontFamily: "var(--font-mono)",
                                        fontWeight: 600,
                                        fontSize: "0.75rem",
                                        letterSpacing: "0.3em",
                                        textTransform: "uppercase",
                                        transition: "all 0.3s cubic-bezier(0.25,0,0,1)",
                                        opacity: status === "sending" ? 0.5 : 1,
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
                                    {status === "sending" ? "TRANSMITTING…" : "TRANSMIT MESSAGE →"}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
