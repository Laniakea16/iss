// İstasyon haritası (üstten görünüm, şematik): x = ileri (uçuş yönü, sağa), y = sancak (aşağı). Birim ≈ metre.
// Dikey (zenit/nadir) modüller, gerçekte üst üste bindikleri için yana açılarak ve ▲/▼ ile gösterilir.
export const MAP_VIEW = [-40.4, -14.6, 59.4, 27.6];
export const MAP = {
  zvezda: { x: -32.65, y: 0, w: 13.1, h: 2.7 },
  zarya: { x: -19.2, y: 0, w: 12.6, h: 2.5 },
  pma1: { x: -11.6, y: 0, w: 1.9, h: 1.6 },
  unity: { x: -7.6, y: 0, w: 5.5, h: 2.7 },
  destiny: { x: 0, y: 0, w: 8.5, h: 2.7 },
  harmony: { x: 8.45, y: 0, w: 7.2, h: 2.7 },
  pma2: { x: 13.35, y: 0, w: 2.0, h: 1.6 },
  dragon: { x: 16.25, y: 0, w: 3.1, h: 2.7 },
  tranquility: { x: -7.6, y: -6.0, w: 2.7, h: 6.7 },
  leonardo: { x: -1.95, y: -7.9, w: 6.0, h: 2.7 },
  beam: { x: -12.05, y: -7.9, w: 3.6, h: 2.5 },
  bishop: { x: -7.6, y: -10.9, w: 2.0, h: 1.9 },
  cupola: { x: -7.6, y: -7.9, r: 1.0, tag: '▼' },
  quest: { x: -7.6, y: 4.6, w: 2.3, h: 5.5 },
  columbus: { x: 9.95, y: 6.1, w: 2.7, h: 6.9 },
  kibo: { x: 9.95, y: -8.25, w: 2.7, h: 11.2 },
  elm: { x: 9.95, y: -5.625, r: 1.05, tag: '▲' },
  poisk: { x: -27.2, y: -3.5, w: 2.0, h: 3.6, tag: '▲' },
  nauka: { x: -27.2, y: 5.6, w: 2.5, h: 8.0, tag: '▼' },
  prichal: { x: -27.2, y: 11.2, w: 2.3, h: 2.3, tag: '▼' },
  rassvet: { x: -14.5, y: 3.7, w: 1.9, h: 4.6, tag: '▼' },
};
