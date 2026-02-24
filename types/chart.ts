export interface Chart {
  id: string
  type: string
  nameKo: string
  nameEn: string
  description?: string | null
  enabled: boolean
  sortOrder: number
  createdAt: Date
  updatedAt: Date
}

export interface ChartConfig {
  type: string
  nameKo: string
  nameEn: string
  icon?: string
  color?: string
}

export const CHART_CONFIGS: ChartConfig[] = [
  {
    type: 'global-kpop',
    nameKo: 'Global K-pop',
    nameEn: 'Global K-pop',
    icon: '🌏',
    color: '#00bcd4',
  },
  {
    type: 'digital',
    nameKo: '디지털',
    nameEn: 'Digital',
    icon: '💿',
    color: '#ff6b35',
  },
  {
    type: 'streaming',
    nameKo: '스트리밍',
    nameEn: 'Streaming',
    icon: '🎵',
    color: '#e53935',
  },
  {
    type: 'download',
    nameKo: '다운로드',
    nameEn: 'Download',
    icon: '⬇️',
    color: '#1565c0',
  },
  {
    type: 'bgm',
    nameKo: 'BGM',
    nameEn: 'BGM',
    icon: '🎼',
    color: '#9c27b0',
  },
]
