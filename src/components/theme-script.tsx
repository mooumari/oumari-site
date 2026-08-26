/**
 * Runs before paint so the stored theme never flashes.
 * The document ships with data-theme="dark" already on it, so this only has
 * to overwrite that when the visitor has explicitly chosen light — which
 * keeps the server-rendered markup correct without a client round trip.
 */
const script = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t}}catch(e){}})()`

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />
}
