import styles from './Header.module.scss';
import { useTheme } from '@/hooks/useTheme.ts';
import MoonIcon from '@/components/Icons/MoonIcon.tsx';
import SunIcon from '@/components/Icons/SunIcon.tsx';

function Header() {
  const { isDark, handleToggleTheme } = useTheme();

  return (
    <header className={styles.header}>
      <div className={`${styles.headerInner} container`}>
        <h1 className={styles.title}>Where in the world?</h1>
        <button className={styles.toggleTheme} onClick={handleToggleTheme}>
          {isDark ? (
            <>
              <SunIcon />
              <span>Light mode</span>
            </>
          ) : (
            <>
              <MoonIcon />
              <span>Dark Mode</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;
