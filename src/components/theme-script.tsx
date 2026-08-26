/**
 * Runs before paint so the stored theme never flashes.
 * Light is the default: only an explicit "dark" choice flips it, which keeps
 * the server-rendered markup correct without a client round trip.
 */
const script = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t}}catch(e){}})()`

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />
}
