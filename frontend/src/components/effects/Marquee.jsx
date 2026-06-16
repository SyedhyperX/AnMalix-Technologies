import React from "react";

export default function Marquee({ items, inverted = false, slow = false }) {
    const content = items.map((i) => i).join("   ✦   ");
    return (
        <div
            data-testid={inverted ? "marquee-inverted" : "marquee"}
            style={{
                overflow: "hidden",
                borderTop: "1px solid rgba(255,255,255,0.12)",
                borderBottom: "1px solid rgba(255,255,255,0.12)",
                background: inverted ? "#fff" : "#000",
                color: inverted ? "#000" : "#fff",
                padding: "18px 0",
                position: "relative",
                zIndex: 3,
            }}
        >
            <div
                className={slow ? "marquee-track-slow" : "marquee-track"}
                style={{
                    display: "flex",
                    whiteSpace: "nowrap",
                    gap: "4rem",
                    width: "max-content",
                }}
            >
                {[0, 1, 2, 3].map((k) => (
                    <span
                        key={k}
                        style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.72rem",
                            letterSpacing: "0.32em",
                            textTransform: "uppercase",
                            paddingRight: "4rem",
                            fontWeight: 500,
                        }}
                    >
                        {content}
                    </span>
                ))}
            </div>
        </div>
    );
}
