export interface Song {
  id: string
  title: string
  artist: string
  album: string
  productionCompany: string
  distributionCompany: string
  spotifyId?: string | null
  youtubeId?: string | null
  albumArtUrl?: string | null
  releaseDate?: Date | null
  createdAt: Date
  updatedAt: Date
}

export interface SongWithRanking extends Song {
  ranking?: Ranking
}

export interface Ranking {
  id: string
  songId: string
  chartType: ChartType
  periodType: PeriodType
  rank: number
  previousRank?: number | null
  change: number
  changeType: ChangeType
  periodStart: Date
  periodEnd: Date
  weekNumber?: number | null
  year: number
  streamCount?: number | null
  createdAt: Date
  updatedAt: Date
}

export type ChartType =
  | 'global-kpop'
  | 'digital'
  | 'streaming'
  | 'download'
  | 'bgm'

export type PeriodType = 'weekly' | 'monthly' | 'yearly'

export type ChangeType = 'up' | 'down' | 'same' | 'new'
