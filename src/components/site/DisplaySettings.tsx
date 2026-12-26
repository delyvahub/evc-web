'use client';

import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { DuskLayer } from '@/components/site/DuskLayer';
import { isChristmasPeriod, seasonKey } from '@/lib/season';
import { applyTheme, THEME_KEY, type ThemeChoice } from '@/lib/theme';

const FAVICON = '/seasonal/favicon-christmas.png';
const MUSIC = '/seasonal/christmas.mp3';
const REVEAL_DELAY_MS = 1200;
const THEMES: ThemeChoice[] = ['light', 'dark', 'system'];
const DEFAULTS = { theme: 'system' as ThemeChoice, christmas: true, snow: false, drift: true, music: false };
type Settings = typeof DEFAULTS;

const KEYS: Record<keyof Settings, string> = { theme: THEME_KEY, christmas: 'evc-season-theme', snow: 'evc-season-flakes', drift: 'evc-season-snow', music: 'evc-season-music' };

function load(): Settings {
  try {
    const read = (key: keyof Settings) => window.localStorage.getItem(KEYS[key]);
    const flag = (key: 'christmas' | 'snow' | 'drift' | 'music') => (read(key) === null ? DEFAULTS[key] : read(key) === 'on');
    return { theme: (read('theme') as ThemeChoice) || 'system', christmas: flag('christmas'), snow: flag('snow'), drift: flag('drift'), music: flag('music') };
  } catch {
    return DEFAULTS;
  }
}

function save(key: keyof Settings, value: string | boolean) {
  try {
    window.localStorage.setItem(KEYS[key], typeof value === 'boolean' ? (value ? 'on' : 'off') : value);
  } catch {
    // Storage blocked: the choice holds for this visit only.
  }
}

function setFavicon(christmas: boolean) {
  for (const link of document.querySelectorAll<HTMLLinkElement>("link[rel='icon']")) {
    link.dataset.baseHref ??= link.getAttribute('href') ?? '';
    const href = christmas ? FAVICON : link.dataset.baseHref;
    if (link.getAttribute('href') !== href) link.setAttribute('href', href);
  }
}

/** Grows (or shrinks) the new look from the logo where the browser supports view transitions. */
function reveal(change: () => void, leaving = false, from?: { x: number; y: number }) {
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return change();
  const root = document.documentElement;
  const logo = [...document.querySelectorAll('.brand-logo')].map((el) => el.getBoundingClientRect()).find((r) => r.width > 0);
  root.style.setProperty('--reveal-x', from ? `${from.x}px` : logo ? `${logo.left + logo.width / 2}px` : '50%');
  root.style.setProperty('--reveal-y', from ? `${from.y}px` : logo ? `${logo.top + logo.height / 2}px` : '0px');
  const phase = from ? 'theme-changing' : leaving ? 'season-leaving' : 'season-entering';
  root.classList.add(phase);
  void document.startViewTransition(change).finished.finally(() => root.classList.remove(phase));
}

export function DisplaySettings() {
  const pathname = usePathname();
  const [settings, setSettings] = useState<Settings | null>(null);
  const [open, setOpen] = useState(false);
  const [inSeason, setInSeason] = useState(false);
  const [greeting, setGreeting] = useState(false);
  const [dressed, setDressed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSettings(load());
    setInSeason(isChristmasPeriod());
  }, []);

  const theme = settings?.theme;
  useEffect(() => {
    if (!theme) return;
    applyTheme(theme);
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const follow = () => applyTheme(theme);
    media.addEventListener('change', follow);
    return () => media.removeEventListener('change', follow);
  }, [theme]);

  // First visit of the season shows the normal page briefly, then reveals the Christmas look.
  const wanted = Boolean(inSeason && settings?.christmas);
  useEffect(() => {
    if (!settings || !inSeason) return;
    if (!wanted) return setDressed(false);
    let seen = true;
    try {
      seen = Boolean(window.localStorage.getItem(seasonKey()));
    } catch {}
    if (seen) return setDressed(true);
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(seasonKey(), '1');
      } catch {}
      reveal(() => {
        document.documentElement.dataset.season = 'christmas';
      });
      setDressed(true);
      setGreeting(true);
    }, REVEAL_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [wanted, inSeason, settings === null]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const data = document.documentElement.dataset;
    if (dressed) {
      data.season = 'christmas';
      data.flakes = settings?.snow ? 'on' : 'off';
      data.snow = settings?.drift ? 'on' : 'off';
    } else {
      delete data.season;
      delete data.flakes;
      delete data.snow;
    }
    setFavicon(dressed);
  }, [dressed, settings?.snow, settings?.drift, pathname]);

  useEffect(() => {
    if (!greeting) return;
    const timer = window.setTimeout(() => setGreeting(false), 7700);
    return () => window.clearTimeout(timer);
  }, [greeting]);

  const stop = useCallback(() => {
    audio.current?.pause();
    setPlaying(false);
  }, []);
  useEffect(() => stop, [stop]);

  const play = () => {
    audio.current ??= Object.assign(new Audio(MUSIC), { loop: true, volume: 0.3 });
    audio.current.play().then(() => setPlaying(true), () => setPlaying(false));
  };

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  if (!settings) return null;

  const update = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    save(key, value);
    setSettings((current) => current && { ...current, [key]: value });
  };

  // The new theme spreads out from the button that was pressed.
  const switchTheme = (name: ThemeChoice, from: HTMLElement) => {
    const box = from.getBoundingClientRect();
    reveal(() => applyTheme(name), false, { x: box.left + box.width / 2, y: box.top + box.height / 2 });
    update('theme', name);
  };

  const toggleChristmas = (on: boolean) => {
    setOpen(false);
    update('christmas', on);
    if (!on) stop();
    else if (settings.music) play();
    reveal(() => {
      if (on) document.documentElement.dataset.season = 'christmas';
      else delete document.documentElement.dataset.season;
    }, !on);
    setDressed(on);
  };

  const toggle = (label: string, checked: boolean, disabled: boolean, onChange: (on: boolean) => void) => (
    <label className="settings-row">
      {label}
      <input type="checkbox" role="switch" checked={checked && !disabled} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );

  const off = !settings.christmas;
  return (
    <>
      <DuskLayer />
      {greeting && (
        <div className="season-greeting" role="status">
          ❄ Season’s greetings from EVC
          <button type="button" aria-label="Dismiss greeting" onClick={() => setGreeting(false)}>✕</button>
        </div>
      )}
      <div className="display-settings" ref={root}>
        {open && (
          <div className="settings-panel" role="group" aria-label="Display settings">
            <p className="settings-title">Appearance</p>
            <div className="settings-themes">
              {THEMES.map((name) => (
                <button key={name} type="button" aria-pressed={settings.theme === name} onClick={(event) => switchTheme(name, event.currentTarget)}>
                  {name}
                </button>
              ))}
            </div>
            {inSeason && (
              <>
                <p className="settings-title">Christmas</p>
                {toggle('Christmas theme', settings.christmas, false, toggleChristmas)}
                {toggle('Snowflakes', settings.snow, off, (on) => update('snow', on))}
                {toggle('Drifting', settings.drift, off || !settings.snow, (on) => update('drift', on))}
                {toggle('Christmas music', playing, off, (on) => {
                  update('music', on);
                  if (on) play();
                  else stop();
                })}
              </>
            )}
          </div>
        )}
        <button type="button" className="settings-button" aria-label="Display settings" aria-expanded={open} onClick={() => setOpen(!open)}>
          {inSeason && settings.christmas ? '🎄' : '◐'}
        </button>
      </div>
    </>
  );
}
