import { useEffect, useState } from 'react';

export type IsDark = true | false;

export function useTheme() {
  const [isDark, setIsDark] = useState<IsDark>(
    () => document.documentElement.dataset.theme === 'dark',
  );

  const handleToggleTheme = () => {
    setIsDark((prevState) => !prevState);
  };

  useEffect(() => {
    const nextTheme = isDark ? 'dark' : 'light';

    document.documentElement.dataset.theme = nextTheme;

    try {
      localStorage.setItem('theme', nextTheme);
    } catch {
      /*  storage unavailable: the theme will change, but it won't be saved */
    }
  }, [isDark]);

  return { isDark, handleToggleTheme };
}
