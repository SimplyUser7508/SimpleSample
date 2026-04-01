import { useTheme } from "@shared/lib/theme/useTheme";
import { Sun, Moon } from "lucide-react";
import styles from './ThemeSwitcher.module.css';


const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className={styles.myBtn} onClick={toggleTheme}>
      {theme === "light" ? <Sun size={25} /> : <Moon size={25} />}
    </button>
  );
};

export default ThemeSwitcher;