import { Play } from 'lucide-react'
import { AlbumArt } from './AlbumArt'
import { RankBadge } from './RankBadge'
import type { ChartEntry } from '@/lib/constants/chartData'

interface ChartRowProps {
  entry: ChartEntry
  index: number
}

export function ChartRow({ entry, index }: ChartRowProps) {
  return (
    <tr className="border-b border-[#ebebeb] transition-colors duration-150 hover:bg-row-hover">
      {/* Rank Cell */}
      <td className="py-3 px-4 text-center align-middle">
        <span className="block text-[22px] font-bold text-text-primary leading-none">
          {entry.rank}
        </span>
        <div className="flex items-center justify-center gap-0.5 mt-0.5">
          <RankBadge change={entry.change} changeType={entry.changeType} />
        </div>
      </td>

      {/* Title Cell */}
      <td className="py-3 px-4 align-middle">
        <div className="flex items-center gap-3.5">
          <AlbumArt index={index} title={entry.title} />
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="text-[15px] font-bold text-text-primary whitespace-nowrap overflow-hidden text-ellipsis">
              {entry.title}
            </span>
            <span className="text-xs text-text-secondary whitespace-nowrap overflow-hidden text-ellipsis">
              {entry.artist} | {entry.album}
            </span>
          </div>
        </div>
      </td>

      {/* Production Cell */}
      <td className="py-3 px-4 align-middle mobile:hidden">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-text-secondary">
            {entry.production}
          </span>
          <span className="text-xs text-text-muted">
            {entry.distribution}
          </span>
        </div>
      </td>

      {/* Play Cell */}
      <td className="py-3 px-4 text-center align-middle mobile:hidden">
        <button
          className="w-8 h-8 rounded-full bg-transparent border border-border-color flex items-center justify-center mx-auto transition-all duration-200 text-text-secondary hover:bg-chart-header-bg hover:border-chart-header-bg hover:text-white"
          title="Play"
        >
          <Play className="w-3 h-3 fill-current" />
        </button>
      </td>
    </tr>
  )
}
