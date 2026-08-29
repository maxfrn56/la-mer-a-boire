import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      className="nav"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 3, ease: [0.16, 1, 0.3, 1] }}
    >
      <a href="#" className="nav__logo">
        La Mer à <em>Boire</em>
      </a>
      <div className="nav__links">
        <a href="#maison">La Maison</a>
        <a href="#carte">La Carte</a>
        <a href="#lieu">Le Lieu</a>
        <a href="#infos">Infos</a>
      </div>
      <a href="tel:+33297889519" className="nav__cta">
        Réserver
      </a>
    </motion.nav>
  );
}
