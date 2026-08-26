/**
 * Everything built but not written up as a full page.
 * Real work, honestly labelled — not padding.
 */
export type ArchiveEntry = {
  name: string
  year: string
  stack: string
  note: string
}

export const archive: ArchiveEntry[] = [
  { name: 'Matbakhi', year: '2025', stack: 'Flutter', note: 'Recipe app indexing Arabic cooking channels' },
  { name: 'Dawatna', year: '2025', stack: 'Convex · RTL', note: 'Arabic invitation builder, template engine' },
  { name: 'ScreenshotsCreator', year: '2025', stack: 'React · Vite', note: 'Bulk App Store screenshot designer, local-first' },
  { name: 'zed-unity', year: '2025', stack: 'Rust · C#', note: 'Unity tooling and an MCP server for the Zed editor' },
  { name: 'ImageGenerator', year: '2025', stack: 'Node · Chrome ext', note: 'Drives the real ChatGPT site from the CLI' },
  { name: 'Corrupt Referee', year: '2025', stack: 'Babylon.js', note: '3D World Cup game where you play the crooked ref' },
  { name: 'GetBereitTiktok', year: '2026', stack: 'Remotion · Azure TTS', note: 'German lesson videos for the GetBereit funnel' },
  { name: 'al-jasus-tiktok', year: '2026', stack: 'Remotion · Azure TTS', note: 'Gulf Arabic videos for Kashafnak' },
  { name: 'PlayTween', year: '2024', stack: 'C# · Unity', note: 'Tweening library' },
  { name: 'rusui', year: '2025', stack: 'Rust', note: 'UI experiments' },
  { name: 'manga-creator-app', year: '2025', stack: 'Flutter', note: 'Local-first manga and webtoon studio' },
  { name: 'arabic-tts', year: '2025', stack: 'Python', note: 'Dialectal Arabic speech synthesis research' },
  { name: 'pixel_morph', year: '2025', stack: 'Flutter', note: 'Image to pixel-art converter' },
  { name: 'my_cv_builder', year: '2025', stack: 'Flutter', note: 'Precursor to Masar' },
  { name: 'Jab Al Eid', year: '2025', stack: 'Flutter', note: 'Arabic social challenge game — on the App Store' },
  { name: 'Juthoor', year: '2026', stack: 'Flutter', note: 'Arabic word-root puzzle — on the App Store' },
  { name: 'Qaid', year: '2026', stack: 'Flutter', note: 'Baloot and Tarneeb scorekeeper — on the App Store' },
  { name: 'Al-Daftar', year: '2026', stack: 'Flutter', note: 'Jamia (rotating savings) manager — on the App Store' },
]

/**
 * 2018–2021, Unity, the hyper-casual era. Fourteen titles shipped to the App
 * Store; all have since been delisted, so there is nothing to link to.
 */
export const hyperCasualEra = {
  count: 14,
  years: '2018–2021',
  /**
   * Delisted, so there is nothing to link — except the two that were later
   * taken back into testing with Homa and now have pages of their own.
   */
  titles: [
    { name: 'WAVY WAY SPACE' }, { name: 'CAN YOU DO IT' }, { name: 'Hit The Ball Now' },
    { name: 'BLOCKY_90' }, { name: 'Roller Splat Hexagon' },
    { name: 'Helix Bounce', slug: 'helix-bounce' }, { name: 'Coloring Snake' },
    { name: 'Jumping Helix' }, { name: 'Helix Coloring' }, { name: 'Helix Coloring Ball' },
    { name: 'Thru The Floor' }, { name: 'Bouncing Color' }, { name: 'In Range Ball' },
    { name: 'Draw Protector', slug: 'draw-protector' },
  ],
}
