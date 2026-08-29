import { RevealTitle, FadeIn, ParallaxImage } from "./shared";

export default function About() {
  return (
    <section className="section" id="maison">
      <div className="about">
        <div className="about__text">
          <FadeIn>
            <p className="section__label">La Maison</p>
          </FadeIn>
          <RevealTitle
            lines={[
              <>Un bistrot les pieds</>,
              <>
                dans l'eau, le regard{" "}
              </>,
              <>
                vers le <em>large.</em>
              </>,
            ]}
          />
          <FadeIn delay={0.25}>
            <p>
              Amarré au port Maria, face aux embruns et au château Turpault,{" "}
              <strong>La Mer à Boire</strong> célèbre la Bretagne dans
              l'assiette : la pêche du jour débarquée à quelques mètres, des
              légumes de la presqu'île, et une carte courte qui change au rythme
              des marées.
            </p>
          </FadeIn>
          <FadeIn delay={0.35}>
            <p>
              Entre les murs de briques, le bois brut et la grande fresque
              céleste, on y vient pour un plat signature, un excellent cocktail
              au coucher du soleil, ou simplement l'envie de prendre… la mer à
              boire.
            </p>
          </FadeIn>
          <FadeIn delay={0.45}>
            <div className="about__figures">
              <div className="about__figure">
                <span className="num">4,7</span>
                <span className="lbl">816 avis</span>
              </div>
              <div className="about__figure">
                <span className="num">100%</span>
                <span className="lbl">Produits frais</span>
              </div>
              <div className="about__figure">
                <span className="num">0 m</span>
                <span className="lbl">De l'océan</span>
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="about__media">
          <ParallaxImage
            src="/images/salle-fresque-2.png"
            alt="La salle du restaurant et sa fresque aurore boréale"
            className="about__img-main"
          />
          <ParallaxImage
            src="/images/terrasse.png"
            alt="La terrasse face au port Maria"
            className="about__img-small"
            speed={8}
          />
        </div>
      </div>
    </section>
  );
}
