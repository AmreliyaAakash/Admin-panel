import React, { useEffect, useState } from 'react';
import { LayoutDashboard } from 'lucide-react';
import { useStateContext } from '../../context/ContextProvider';

const SPLASH_SEEN_KEY = 'welcomeSplashSeen';
const VISIBLE_MS = 1400;
const FADE_MS = 400;

/**
 * One-time animated splash shown the first time the app loads in a browser
 * session. Fades out and unmounts itself; never shown again until the tab
 * is closed and reopened (sessionStorage).
 */
const WelcomeSplash = () => {
  const { accent } = useStateContext();
  const [visible, setVisible] = useState(() => !sessionStorage.getItem(SPLASH_SEEN_KEY));
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (!visible) return undefined;

    sessionStorage.setItem(SPLASH_SEEN_KEY, '1');
    const fadeTimer = setTimeout(() => setFadingOut(true), VISIBLE_MS);
    const removeTimer = setTimeout(() => setVisible(false), VISIBLE_MS + FADE_MS);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-[hsl(var(--background))] transition-opacity duration-[400ms] ease-out ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        className="h-16 w-16 rounded-2xl flex items-center justify-center text-white shadow-lg animate-in zoom-in-50 fade-in-0 duration-500"
        style={{ backgroundColor: accent.hex }}
      >
        <LayoutDashboard className="h-8 w-8 animate-pulse" />
      </div>
      <div className="flex flex-col items-center gap-1 animate-in fade-in-0 slide-in-from-bottom-2 duration-700">
        <h1 className="text-xl font-bold tracking-tight text-[hsl(var(--foreground))]">
          Welcome back, Aakash
        </h1>
        <p className="text-sm text-[hsl(var(--muted-foreground))]">Loading your dashboard…</p>
      </div>
      <div className="h-1 w-40 rounded-full bg-[hsl(var(--muted))] overflow-hidden mt-2">
        <div
          className="h-full rounded-full"
          style={{
            backgroundColor: accent.hex,
            animation: `welcome-progress ${VISIBLE_MS}ms ease-in-out forwards`
          }}
        />
      </div>
    </div>
  );
};

export default WelcomeSplash;
