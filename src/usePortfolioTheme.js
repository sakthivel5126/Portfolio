import { useEffect, useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { useReducedMotion } from 'framer-motion';

const key = 'portfolio-theme-override';

export function nextBoundary(now) {
  const next = new Date(now);
  const hour = [5, 8, 17, 19].find(h => h > now.getHours());
  next.setHours(hour ?? 29, 0, 0, 0);
  return next.getTime();
}

function readMode() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.until === nextBoundary(new Date()) && ['light','dark'].includes(saved.mode)) {
      return saved;
    }
  } catch { /* Use the local schedule when storage is unavailable. */ }
  return null;
}

export function localSky(hour) {
  if (hour < 5 || hour >= 19) return 'night';
  if (hour < 8) return 'sunrise';
  if (hour < 17) return 'day';
  return 'sunset';
}

export function resolveSky(mode, hour) {
  return mode === 'auto' ? localSky(hour) : mode === 'dark' ? 'night' : 'day';
}

export function usePortfolioTheme() {
  const [override, setOverride] = useState(readMode);
  const [hour, setHour] = useState(() => new Date().getHours());
  const reduced = useReducedMotion();
  const sky = resolveSky(override?.mode ?? 'auto', hour);
  const theme = sky === 'night' || sky === 'sunset' ? 'dark' : 'light';

  useEffect(() => {
    let timer;
    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      setHour(now.getHours());
      const until = nextBoundary(now);
      setOverride(saved => saved?.until === until ? saved : null);
      timer = setTimeout(refresh, 60000 - now.getSeconds()*1000 - now.getMilliseconds());
    }
    function sync(event) {
      if (event.type === 'storage' && event.key !== key && event.key !== null) return;
      if (event.type === 'storage' || event.persisted) setOverride(readMode());
      refresh();
    }
    refresh();
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('pageshow', sync);
    window.addEventListener('storage', sync);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('pageshow', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.sky = sky;
    const colors = {sunrise:'#fff5e9', day:'#fafbfc', sunset:'#241b34', night:'#090d16'};
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', colors[sky]);
  }, [theme, sky]);

  function select(next, event) {
    const time = new Date();
    const now = time.getHours();
    const change = () => {
      setHour(now);
      const saved = {mode:next, until:nextBoundary(time)};
      setOverride(saved);
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch { /* Session only */ }
    };
    if (reduced || !document.startViewTransition || resolveSky(next, now) === sky) return change();
    const rect = event?.currentTarget?.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty('--theme-x', rect ? rect.left+rect.width/2+'px' : '50%');
    root.style.setProperty('--theme-y', rect ? rect.top+rect.height/2+'px' : '40%');
    document.startViewTransition(() => flushSync(change));
  }

  return {
    theme,
    toggleTheme: event => select(theme === 'dark' ? 'light' : 'dark', event),

  };
}
