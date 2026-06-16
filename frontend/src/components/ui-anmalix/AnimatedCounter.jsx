import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsapSetup";

export default function AnimatedCounter({ value, suffix = "", decimals = 0, testId }) {
    const ref = useRef(null);
    const [display, setDisplay] = useState("0");

    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        const obj = { v: 0 };
        const trigger = ScrollTrigger.create({
            trigger: node,
            start: "top 80%",
            once: true,
            onEnter: () => {
                gsap.to(obj, {
                    v: value,
                    duration: 2.2,
                    ease: "power3.out",
                    onUpdate: () => {
                        setDisplay(obj.v.toFixed(decimals));
                    },
                });
            },
        });
        return () => trigger.kill();
    }, [value, decimals]);

    return (
        <span ref={ref} data-testid={testId}>
            {display}
            {suffix}
        </span>
    );
}
