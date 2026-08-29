import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";

const Shell = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2C6.5 2 2 6.5 2 12c0 5.5 4.5 10 10 10s10-4.5 10-10C22 6.5 17.5 2 12 2zm0 3c3.9 0 7 3.1 7 7 0 3.9-3.1 7-7 7s-7-3.1-7-7c0-3.9 3.1-7 7-7z" />
  </svg>
);

const ITEMS = [
  <>Produits de la mer</>,
  <>
    <em>Pêche locale</em>
  </>,
  <>Excellents cocktails</>,
  <>
    <em>Terrasse face à l'océan</em>
  </>,
  <>Cuisine du marché</>,
];

export default function Marquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  // Le marquee accélère et s'inverse selon la vitesse de scroll
  const velocityFactor = useTransform(smoothVelocity, [-2000, 0, 2000], [-4, 1, 4], {
    clamp: false,
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    const moveBy = -0.24 * velocityFactor.get() * (delta / 16.6);
    baseX.set(baseX.get() + moveBy);
  });

  const content = (
    <>
      {ITEMS.map((item, i) => (
        <span className="marquee__item" key={i}>
          {item}
          <Shell />
        </span>
      ))}
    </>
  );

  return (
    <div className="marquee">
      <motion.div className="marquee__track" style={{ x }}>
        {content}
        {content}
      </motion.div>
    </div>
  );
}
