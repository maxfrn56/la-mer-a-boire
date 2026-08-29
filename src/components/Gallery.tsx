import { RevealTitle, FadeIn, ParallaxImage } from "./shared";

const ITEMS = [
  {
    src: "/images/chateau-mer.png",
    alt: "Le château Turpault vu de la côte sauvage",
    caption: "Le château Turpault — à deux pas",
    cls: "gallery__item--1",
  },
  {
    src: "/images/bar.png",
    alt: "Le bar et ses tabourets ocre",
    caption: "Le comptoir & ses cocktails",
    cls: "gallery__item--2",
  },
  {
    src: "/images/carte-monde.png",
    alt: "La carte du monde et ses cartes postales",
    caption: "Les voyages de la maison",
    cls: "gallery__item--3",
  },
  {
    src: "/images/terrasse.png",
    alt: "La terrasse ensoleillée face au port",
    caption: "La terrasse, plein sud",
    cls: "gallery__item--4",
  },
];

export default function Gallery() {
  return (
    <section className="section" id="lieu">
      <FadeIn>
        <p className="section__label">Le Lieu</p>
      </FadeIn>
      <RevealTitle
        lines={[
          <>Entre le port,</>,
          <>
            la côte <em>sauvage</em> et nous.
          </>,
        ]}
      />

      <div className="gallery" style={{ marginTop: "4rem" }}>
        {ITEMS.map((item, i) => (
          <div className={`gallery__item-wrap ${item.cls}`} key={item.src} style={{ gridColumn: undefined }}>
            <ParallaxImage
              src={item.src}
              alt={item.alt}
              className="gallery__item"
              speed={8 + (i % 2) * 4}
            />
            <FadeIn delay={0.2} y={16}>
              <p className="gallery__caption">{item.caption}</p>
            </FadeIn>
          </div>
        ))}
      </div>
    </section>
  );
}
