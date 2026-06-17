export default function GhostNumber({ number, align = "left" }) {
    return (
        <span
            aria-hidden="true"
            className="ghost-number"
            style={{
                position: "absolute",
                top: "-0.15em",
                [align]: "-0.05em",
                fontSize: "clamp(8rem, 22vw, 22rem)",
                fontWeight: 900,
                color: "rgba(255,255,255,0.035)",
                fontFamily: "var(--font-display)",
                lineHeight: 1,
                userSelect: "none",
                pointerEvents: "none",
                zIndex: 0,
                letterSpacing: "-0.05em",
            }}
        >
            {number}
        </span>
    );
}
