import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { RevealTitle, FadeIn } from "./shared";

const DISHES = [
  {
    img: "/images/plat-lotte.png",
    name: "Lotte rôtie, linguine à l'encre",
    price: "29 €",
    desc: "Médaillons de lotte dorés, velouté de potimarron safrané, patate douce rôtie.",
  },
  {
    img: "/images/plat-croustillant.png",
    name: "Croustillants de la mer",
    price: "16 €",
    desc: "Beignets iodés, crème anchoïade, tomates confites et fleurs de la presqu'île.",
  },
  {
    img: "/images/plat-viande.png",
    name: "Filet mignon, chorizo doux",
    price: "26 €",
    desc: "Terre et mer assumé : jus corsé, courgettes fondantes, tomates cerises rôties.",
  },
  {
    img: "/images/bar.png",
    name: "Le comptoir",
    price: "8–14 €",
    desc: "Cocktails signatures, vins de vignerons et bières bretonnes, au bar ou en terrasse.",
  },
];

export default function Dishes() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const x = useTransform(smooth, [0, 1], ["0%", "-62%"]);

  return (
    <section className="dishes" id="carte" ref={ref} style={{ height: "320vh" }}>
      <div className="dishes__sticky">
        <div className="dishes__header">
          <div>
            <FadeIn>
              <p className="section__label">La Carte</p>
            </FadeIn>
            <RevealTitle
              lines={[
                <>
                  Au gré des <em>marées</em>
                </>,
              ]}
            />
          </div>
          <FadeIn delay={0.3}>
            <p className="dishes__hint">( Scroller pour explorer )</p>
          </FadeIn>
        </div>

        <motion.div className="dishes__track" style={{ x }}>
          <div className="dish dish--intro">
            <p className="big">
              Une carte courte,
              <br />
              dictée par la <em>criée</em>
              <br />
              du matin.
            </p>
            <p>
              Nos plats évoluent chaque semaine selon les arrivages de Port
              Maria. Voici quelques signatures qui racontent la maison.
            </p>
          </div>

          {DISHES.map((dish, i) => (
            <article className="dish" key={dish.name}>
              <div className="dish__img">
                <span className="dish__num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <img src={dish.img} alt={dish.name} />
              </div>
              <div className="dish__body">
                <h3 className="dish__name">{dish.name}</h3>
                <span className="dish__price">{dish.price}</span>
              </div>
              <p className="dish__desc">{dish.desc}</p>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
