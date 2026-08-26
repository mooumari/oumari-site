/**
 * Runs before paint so neither stored choice ever flashes.
 * Light and the Cabinet mood are the defaults: only an explicit stored value
 * changes them, which keeps the server-rendered markup correct by default.
 */
const script = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){d.dataset.theme=t}var m=localStorage.getItem('mood');if(m==='green'||m==='cabinet'){d.dataset.mood=m}}catch(e){}})()`

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />
}
