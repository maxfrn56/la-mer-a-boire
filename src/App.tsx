import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useLenis } from "./hooks/useLenis";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Dishes from "./components/Dishes";
import Quote from "./components/Quote";
import Gallery from "./components/Gallery";
import Infos from "./components/Infos";
import Footer from "./components/Footer";

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useLenis(loaded);

  return (
    <>
      <Cursor />
      <div className="grain" />

      <AnimatePresence mode="wait">
        {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      <Navbar />

      <main>
        <Hero started={loaded} />
        <Marquee />
        <About />
        <Dishes />
        <Quote />
        <Gallery />
        <Infos />
      </main>

      <Footer />
    </>
  );
}
