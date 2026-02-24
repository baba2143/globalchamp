/**
 * Album Art Gradient Colors
 * Exact color palette from original Manus Circle Chart implementation
 * 50 colors cycled to create gradient pairs with offset +5
 * Used in a cycling pattern with 135deg diagonal gradient
 */

export interface GradientPair {
  from: string
  to: string
}

/**
 * Original 50-color palette from script.js (lines 59-69)
 * Exact colors to maintain pixel-perfect design fidelity
 */
export const ALBUM_ART_COLORS = [
  '#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#43e97b', '#38f9d7',
  '#fa709a', '#fee140', '#a18cd1', '#fbc2eb', '#ff9a9e', '#fecfef',
  '#a1c4fd', '#c2e9fb', '#d4fc79', '#96e6a1', '#fddb92', '#d1fdff',
  '#667eea', '#764ba2', '#f77062', '#fe5196', '#c471ed', '#12c2e9',
  '#f64f59', '#c471ed', '#12c2e9', '#43e97b', '#38f9d7', '#4facfe',
  '#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#43e97b', '#38f9d7',
  '#fa709a', '#fee140', '#a18cd1', '#fbc2eb', '#ff9a9e', '#fecfef',
  '#a1c4fd', '#c2e9fb', '#d4fc79', '#96e6a1', '#fddb92', '#d1fdff',
  '#667eea', '#764ba2'
] as const

/**
 * Get gradient pair for album art based on index
 * Mimics original logic: color[index] + color[(index + 5) % length]
 * See: script.js line 108
 */
export function getAlbumGradient(index: number): GradientPair {
  const from = ALBUM_ART_COLORS[index % ALBUM_ART_COLORS.length]
  const to = ALBUM_ART_COLORS[(index + 5) % ALBUM_ART_COLORS.length]
  return { from, to }
}

/**
 * Generate CSS gradient string (135deg diagonal)
 */
export function generateGradientCSS(gradient: GradientPair, angle: number = 135): string {
  return `linear-gradient(${angle}deg, ${gradient.from} 0%, ${gradient.to} 100%)`
}

/**
 * Get inline style object for album art
 */
export function getAlbumGradientStyle(index: number): { background: string } {
  const gradient = getAlbumGradient(index)
  return { background: generateGradientCSS(gradient) }
}
