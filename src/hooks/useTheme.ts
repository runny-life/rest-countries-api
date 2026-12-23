import { useEffect, useState } from 'react';

export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);

  const isDark = theme === 'dark';

  const handleToggleTheme = () => {
    const nextTheme = isDark ? 'light' : 'dark';

    try {
      localStorage.setItem('theme', nextTheme);
    } catch {
      /*  storage unavailable: the theme will change, but it won't be saved */
    }
    setTheme(nextTheme);
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return { isDark, handleToggleTheme };
}
