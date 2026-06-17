import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../../lib/gsapSetup";

export default function SmoothScroll({ children }) {
    useEffect(() => {
        const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        if (reduced) return;

        const isMobile = window.innerWidth < 768;
        const lenis = new Lenis({
            duration: isMobile ? 0.5 : 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: !isMobile,
            smoothTouch: false,
            touchInertia: isMobile ? 0.1 : 0,
        });

        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);

        return () => {
            lenis.destroy();
        };
    }, []);

    return <>{children}</>;
}
