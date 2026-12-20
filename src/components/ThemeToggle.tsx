import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useFx } from '../i18n/fx';

/** Dark is the default; the choice is saved and applied before first paint by a script in index.html. */
export function ThemeToggle() {
  const f = useFx();
  const [light, setLight] = useState(false);
  useEffect(() => setLight(document.documentElement.dataset.theme === 'light'), []);
  const toggle = () => {
    const next = !light;
    setLight(next);
    const root = document.documentElement;
    root.classList.add('theme-anim');
    if (next) root.dataset.theme = 'light';
    else delete root.dataset.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#f4f7fb' : '#070a0f');
    try {
      localStorage.setItem('theme', next ? 'light' : 'dark');
    } catch {
      /* storage blocked: keep the choice for this visit only */
    }
    window.setTimeout(() => root.classList.remove('theme-anim'), 400);
  };
  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label={light ? f.chrome.themeToDark : f.chrome.themeToLight} title={light ? f.chrome.themeToDark : f.chrome.themeToLight}>
      {light ? <Moon /> : <Sun />}
    </button>
  );
}
