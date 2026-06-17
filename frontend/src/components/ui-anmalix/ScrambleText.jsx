import { useRef, useCallback } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

export default function ScrambleText({ text, as: Tag = "span", className, style, refProp }) {
    const ref = useRef(null);
    const frame = useRef(0);
    const iteration = useRef(0);

    const setRef = (el) => {
        ref.current = el;
        if (refProp) refProp(el);
        if (el) el.setAttribute("data-text", text);
    };

    const scramble = useCallback(() => {
        cancelAnimationFrame(frame.current);
        iteration.current = 0;

        const step = () => {
            if (!ref.current) return;
            ref.current.innerText = text
                .split("")
                .map((char, i) => {
                    if (char === " ") return " ";
                    if (i < iteration.current) return char;
                    return CHARS[Math.floor(Math.random() * CHARS.length)];
                })
                .join("");

            if (iteration.current < text.length) {
                iteration.current += 1 / 2;
                frame.current = requestAnimationFrame(step);
            } else if (ref.current) {
                ref.current.innerText = text;
            }
        };
        frame.current = requestAnimationFrame(step);
    }, [text]);

    return (
        <Tag
            ref={setRef}
            className={className}
            style={style}
            onMouseEnter={scramble}
            onFocus={scramble}
        >
            {text}
        </Tag>
    );
}
