import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

function TitleLine({
  children,
  delay,
  started,
}: {
  children: React.ReactNode;
  delay: number;
  started: boolean;
}) {
  return (
    <span className="line">
      <motion.span
        initial={{ y: "110%", rotate: 3 }}
        animate={started ? { y: 0, rotate: 0 } : {}}
        transition={{ duration: 1.4, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero({ started }: { started: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section className="hero" ref={ref}>
      <motion.div className="hero__bg" style={{ y: bgY, scale: bgScale }}>
        <motion.img
          src="/images/sunset.png"
          alt="Coucher de soleil sur le château Turpault, Quiberon"
          initial={{ scale: 1.25, filter: "brightness(0) saturate(1.05)" }}
          animate={started ? { scale: 1, filter: "brightness(0.62) saturate(1.05)" } : {}}
          transition={{ duration: 2.2, ease: EASE }}
        />
      </motion.div>
      <div className="hero__veil" />

      <motion.div
        className="hero__content"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.p
          className="hero__kicker"
          initial={{ opacity: 0, x: -20 }}
          animate={started ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 0.4, ease: EASE }}
        >
          Bistrot gourmand — Port Maria, Quiberon
        </motion.p>

        <h1 className="hero__title">
          <TitleLine started={started} delay={0.55}>
            La Mer
          </TitleLine>
          <TitleLine started={started} delay={0.7}>
            à <em>Boire</em>
          </TitleLine>
        </h1>
      </motion.div>

      <motion.div
        className="hero__bottom"
        initial={{ opacity: 0 }}
        animate={started ? { opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: 1.6 }}
      >
        <div className="hero__scroll">
          <div className="hero__scroll-line" />
          <span>Faire défiler</span>
        </div>
        <span>1 Bd d'Hoedic — face à l'océan</span>
        <span>Cuisine iodée &amp; produits bruts</span>
      </motion.div>
    </section>
  );
}
