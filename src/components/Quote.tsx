import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeIn } from "./shared";

export default function Quote() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  return (
    <section className="quote" ref={ref}>
      <motion.div className="quote__bg" style={{ y, scale }}>
        <img
          src="/images/salle-fresque.png"
          alt="La fresque aurore boréale de la salle"
        />
      </motion.div>
      <div className="quote__veil" />

      <div className="quote__content">
        <FadeIn y={60}>
          <p className="quote__text">
            « Ce n'est pas la mer à boire…
            <br />
            c'est la mer à <em>déguster</em>. »
          </p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <p className="quote__author">L'esprit de la maison</p>
        </FadeIn>
      </div>
    </section>
  );
}
