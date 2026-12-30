import { useEffect, useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { useReducedMotion } from 'framer-motion';

const key = 'portfolio-theme-mode';
function readMode() {
  try {
    const saved = localStorage.getItem(key);
    return ['light','dark','auto'].includes(saved) ? saved : 'auto';
  } catch { return 'auto'; }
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
  const [mode, setMode] = useState(readMode);
  const [hour, setHour] = useState(() => new Date().getHours());
  const reduced = useReducedMotion();
  const sky = resolveSky(mode, hour);
  const theme = sky === 'night' || sky === 'sunset' ? 'dark' : 'light';

  useEffect(() => {
    if (mode !== 'auto') return;
    let timer;
    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      setHour(now.getHours());
      timer = setTimeout(refresh, 60000 - now.getSeconds()*1000 - now.getMilliseconds());
    }
    refresh();
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('pageshow', refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('pageshow', refresh);
    };
  }, [mode]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.sky = sky;
    const colors = {sunrise:'#fff5e9', day:'#fafbfc', sunset:'#241b34', night:'#090d16'};
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', colors[sky]);
  }, [theme, sky]);

  function select(next, event) {
    const now = new Date().getHours();
    const change = () => {
      setHour(now);
      setMode(next);
      try { localStorage.setItem(key, next); } catch { /* Session only */ }
    };
    if (reduced || !document.startViewTransition || resolveSky(next, now) === sky) return change();
    const rect = event?.currentTarget?.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty('--theme-x', rect ? rect.left+rect.width/2+'px' : '50%');
    root.style.setProperty('--theme-y', rect ? rect.top+rect.height/2+'px' : '40%');
    document.startViewTransition(() => flushSync(change));
  }

  return {
    theme, sky, automatic: mode === 'auto',
    toggleTheme: event => select(theme === 'dark' ? 'light' : 'dark', event),
    toggleAuto: event => select(mode === 'auto' ? theme : 'auto', event)
  };
}
