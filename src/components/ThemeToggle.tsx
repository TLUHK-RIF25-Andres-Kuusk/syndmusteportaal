import { useTheme } from "../hooks/useTheme";
import styles from "./ThemeToggle.module.css";

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  return (
    <button
      type="button"
      className={styles.button}
      onClick={() =>
        setTheme(theme === "light" ? "dark" : "light")
      }
    >
      Vaheta teemat
    </button>
  );
};