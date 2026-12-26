export type ThemeChoice = 'light' | 'dark' | 'system';

export const THEME_KEY = 'evc-theme';

/** Runs in <head> before the first paint, so a dark page never flashes light. */
export const THEME_SCRIPT = `(function(){var c;try{c=localStorage.getItem('${THEME_KEY}')}catch(e){}var d=c==='dark'||((!c||c==='system')&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light'})()`;

export function applyTheme(choice: ThemeChoice): void {
  const dark = choice === 'dark' || (choice === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}
