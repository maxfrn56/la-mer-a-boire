import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1] as const;

const MOTION_TAGS = { h2: motion.h2, h3: motion.h3, p: motion.p } as const;

/**
 * Titre révélé ligne par ligne au scroll (masque + translation).
 * L'observation se fait sur le titre parent : les spans masqués par
 * overflow:hidden ne sont jamais "intersecting" pour l'IntersectionObserver.
 */
export function RevealTitle({
  lines,
  className = "section__title",
  as = "h2",
}: {
  lines: React.ReactNode[];
  className?: string;
  as?: keyof typeof MOTION_TAGS;
}) {
  const MotionTag = MOTION_TAGS[as];
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-15% 0px" }}
    >
      {lines.map((line, i) => (
        <span className="reveal-line" key={i}>
          <motion.span
            custom={i}
            variants={{
              hidden: { y: "110%" },
              visible: (n: number) => ({
                y: "0%",
                transition: { duration: 1.1, delay: n * 0.12, ease: EASE },
              }),
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/** Bloc en fondu + translation à l'entrée dans le viewport. */
export function FadeIn({
  children,
  delay = 0,
  y = 40,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Image avec révélation par clip-path et parallax interne au scroll.
 * Le whileInView est porté par un wrapper jamais masqué : un élément
 * entièrement clippé n'est pas "intersecting" pour l'IntersectionObserver.
 */
export function ParallaxImage({
  src,
  alt,
  className,
  speed = 12,
}: {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed}%`, "0%"]);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10% 0px" }}
      style={{ overflow: "hidden" }}
    >
      <motion.div
        variants={{
          hidden: { clipPath: "inset(100% 0 0 0)" },
          visible: {
            clipPath: "inset(0% 0 0 0)",
            transition: { duration: 1.3, ease: EASE },
          },
        }}
        style={{ width: "100%", height: "100%" }}
      >
        <motion.img src={src} alt={alt} style={{ y }} />
      </motion.div>
    </motion.div>
  );
}
