import { RevealTitle, FadeIn } from "./shared";

const ROWS = [
  { k: "Adresse", v: "1 Bd d'Hoedic, 56170 Quiberon" },
  { k: "Téléphone", v: "02 97 88 95 19" },
  { k: "Cuisine", v: "12:00 — 14:30 · 19:00 — 22:00" },
  { k: "Bar", v: "Jusqu'à minuit" },
  { k: "Prix", v: "30 — 60 € par personne" },
];

export default function Infos() {
  return (
    <section className="section infos" id="infos">
      <div className="infos__grid">
        <div>
          <FadeIn>
            <p className="section__label">Infos pratiques</p>
          </FadeIn>
          <RevealTitle
            className="infos__title"
            lines={[
              <>Venez comme</>,
              <>
                la marée : <em>quand</em>
              </>,
              <>
                <em>ça vous porte.</em>
              </>,
            ]}
          />
          <FadeIn delay={0.4}>
            <a href="tel:+33297889519" className="infos__cta">
              <span>Réserver une table</span>
              <span aria-hidden="true">→</span>
            </a>
          </FadeIn>
        </div>

        <div className="infos__list">
          {ROWS.map((row, i) => (
            <FadeIn key={row.k} delay={i * 0.08} y={24}>
              <div className="infos__row">
                <span className="k">{row.k}</span>
                <span className="v">{row.v}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
