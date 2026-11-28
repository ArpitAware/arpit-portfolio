import { useCallback, useEffect, useState } from 'react';

const KEY = 'aa-theme';

const read = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

/**
 * Dark is the designed default; the choice is remembered and applied to the
 * document element, which is what every token override keys off.
 */
export default function useTheme() {
  const [theme, setTheme] = useState(read);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    try {
      localStorage.setItem(KEY, theme);
    } catch {
      /* storage can be blocked; the theme still applies for this visit */
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#d5e4f6' : '#08090c');
  }, [theme]);

  const toggle = useCallback(() => setTheme((value) => (value === 'light' ? 'dark' : 'light')), []);

  return { theme, toggle };
}
