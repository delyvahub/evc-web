export type ThemeChoice = 'light' | 'dark' | 'system';

export const THEME_KEY = 'evc-theme';

/** Runs in <head> before the first paint, so a dark page never flashes light. */
// The marketplace is another origin, so the chosen theme travels on the link.
const THEME_BRIDGE = `(function(){var K='${THEME_KEY}';try{var u=new URL(location.href),t=u.searchParams.get('theme');if(t==='light'||t==='dark'){localStorage.setItem(K,t);u.searchParams.delete('theme');history.replaceState(null,'',u.pathname+u.search+u.hash)}}catch(e){}document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="evc-marketplace.vercel.app"]');if(!a)return;try{var c=localStorage.getItem(K);if(c!=='light'&&c!=='dark')return;var x=new URL(a.href);x.searchParams.set('theme',c);a.href=x.toString()}catch(e){}},true)})();`;

export const THEME_SCRIPT = `${THEME_BRIDGE}(function(){var c;try{c=localStorage.getItem('${THEME_KEY}')}catch(e){}var d=c==='dark'||((!c||c==='system')&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light'})()`;

export function applyTheme(choice: ThemeChoice): void {
  const dark = choice === 'dark' || (choice === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}
