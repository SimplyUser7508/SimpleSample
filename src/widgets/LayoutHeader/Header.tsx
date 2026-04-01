import ThemeSwitcher from '@features/ThemeSwitcher/ui/ThemeSwitcher';
import { AboutProject } from './ui/AboutProject/AboutProject';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.myHeader}>
      <AboutProject />
      <ThemeSwitcher />
    </header>
  );
};

export default Header;
