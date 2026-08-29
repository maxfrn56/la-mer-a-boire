import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeIn } from "./shared";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["30%", "0%"]);

  return (
    <footer className="footer" ref={ref}>
      <motion.p className="footer__big" style={{ y }}>
        À <em>bientôt,</em>
        <br />
        face à la mer.
      </motion.p>

      <FadeIn delay={0.2}>
        <div className="footer__meta">
          <span>La Mer à Boire — Bistrot Gourmand</span>
          <a
            href="https://maps.google.com/?q=La+Mer+à+Boire+Quiberon"
            target="_blank"
            rel="noreferrer"
          >
            1 Bd d'Hoedic, Quiberon
          </a>
          <a href="tel:+33297889519">02 97 88 95 19</a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
          >
            Facebook
          </a>
          <span>© 2026 — Maquette</span>
        </div>
      </FadeIn>
    </footer>
  );
}
