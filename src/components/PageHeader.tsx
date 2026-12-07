import { NavLink } from "react-router";
import styles from "./PageHeader.module.css";

export const PageHeader = () => {
  return (
    <div className={styles.header}>
      <h1>Haapsalu Retro-filmiõhtud</h1>

      <p>
        Vanad head filmid suurel ekraanil, klassika,
        kultusfilmid ja unustamatud kinoõhtud.
      </p>

      <p>Korraldaja: Haapsalu Filmiklubi</p>

      <nav className={styles.nav} aria-label="Põhimenüü">
        <NavLink to="/" end>
          Kava
        </NavLink>

        <NavLink to="/korraldajast">
          Korraldajast
        </NavLink>

        <NavLink to="/admin">Haldus</NavLink>
      </nav>
    </div>
  );
};