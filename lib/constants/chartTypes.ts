/**
 * Chart Types Configuration
 * Matches original sidebar navigation from index.html
 */

export interface ChartType {
  id: string
  name: string
  nameKo: string
  enabled: boolean
}

/**
 * All chart types from original Circle Chart sidebar
 * Based on index.html lines 35-46
 */
export const CHART_TYPES: ChartType[] = [
  { id: 'global-kpop', name: 'Global K-pop Chart', nameKo: 'Global K-pop Chart', enabled: true },
  { id: 'digital', name: 'Digital Chart', nameKo: 'Digital Chart', enabled: true },
  { id: 'streaming', name: 'Streaming Chart', nameKo: 'Streaming Chart', enabled: true },
  { id: 'download', name: 'Download Chart', nameKo: 'Download Chart', enabled: true },
  { id: 'bgm', name: 'BGM Chart', nameKo: 'BGM Chart', enabled: true },
  { id: 'v-coloring', name: 'V Coloring Chart', nameKo: 'V Coloring Chart', enabled: true },
  { id: 'album', name: 'Album Chart', nameKo: 'Album Chart', enabled: true },
  { id: 'retail-album', name: 'Retail Album Chart', nameKo: 'Retail Album Chart', enabled: true },
  { id: 'singing-room', name: 'Singing Room Chart', nameKo: 'Singing Room Chart', enabled: true },
  { id: 'bell', name: 'Bell Chart', nameKo: 'Bell Chart', enabled: true },
  { id: 'ring', name: 'Ring Chart', nameKo: 'Ring Chart', enabled: true },
  { id: 'social', name: 'Social Chart 3.0', nameKo: 'Social Chart 3.0', enabled: true },
]

/**
 * Get chart type by ID
 */
export function getChartTypeById(id: string): ChartType | undefined {
  return CHART_TYPES.find(chart => chart.id === id)
}

/**
 * Sidebar navigation sections
 */
export const NAV_SECTIONS = [
  { id: 'chart', title: 'CHART', isActive: true },
  { id: 'certification', title: 'CERTIFICATION', isActive: false },
  { id: 'news', title: 'NEWS', isActive: false },
  { id: 'archive', title: 'ARCHIVE', isActive: false },
  { id: 'community', title: 'COMMUNITY', isActive: false },
] as const
