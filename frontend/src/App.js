import { useState } from "react";
import "./App.css";
import SmoothScroll from "./components/effects/SmoothScroll";
import MagneticCursor from "./components/effects/MagneticCursor";
import ParticleField from "./components/effects/ParticleField";
import Preloader from "./components/effects/Preloader";
import Marquee from "./components/effects/Marquee";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import TechEcosystem from "./components/sections/TechEcosystem";
import Projects from "./components/sections/Projects";
import Stats from "./components/sections/Stats";
import Process from "./components/sections/Process";
import FounderVision from "./components/sections/FounderVision";
import Contact from "./components/sections/Contact";
import { MARQUEE_ITEMS } from "./data/content";

export default function App() {
    const [loaded, setLoaded] = useState(false);

    return (
        <div className="App" data-testid="app-root">
            {!loaded && <Preloader onDone={() => setLoaded(true)} />}
            <div className="grid-overlay" aria-hidden="true" />
            <ParticleField />
            <MagneticCursor />
            <SmoothScroll>
                <Navbar />
                <main>
                    <Hero />
                    <Marquee items={MARQUEE_ITEMS} />
                    <Services />
                    <Marquee items={MARQUEE_ITEMS} inverted slow />
                    <TechEcosystem />
                    <Projects />
                    <Marquee items={MARQUEE_ITEMS} slow />
                    <Stats />
                    <Process />
                    <FounderVision />
                    <Contact />
                </main>
                <Footer />
            </SmoothScroll>
        </div>
    );
}
