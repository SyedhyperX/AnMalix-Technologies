export default function SectionLabel({ children, testId }) {
    return (
        <div
            data-testid={testId}
            style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.55)",
                display: "inline-flex",
                alignItems: "center",
                gap: "1rem",
                marginBottom: "1.5rem",
            }}
        >
            <span style={{ width: 32, height: 1, background: "rgba(255,255,255,0.4)" }} />
            {children}
        </div>
    );
}
