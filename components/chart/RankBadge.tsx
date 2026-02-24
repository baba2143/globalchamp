interface RankBadgeProps {
  change: string
  changeType: 'up' | 'down' | 'same' | 'new'
}

export function RankBadge({ change, changeType }: RankBadgeProps) {
  if (changeType === 'new') {
    return (
      <span className="text-[11px] text-new-label font-bold">
        new
      </span>
    )
  }

  if (changeType === 'same' || change === '-') {
    return (
      <span className="flex items-center justify-center gap-0.5 text-[11px] text-rank-same">
        <span className="text-[10px]">—</span>
      </span>
    )
  }

  if (changeType === 'up') {
    return (
      <span className="flex items-center justify-center gap-0.5 text-[11px] text-rank-up">
        <span className="text-[10px]">▲</span>{change}
      </span>
    )
  }

  if (changeType === 'down') {
    return (
      <span className="flex items-center justify-center gap-0.5 text-[11px] text-rank-down">
        <span className="text-[10px]">▼</span>{change}
      </span>
    )
  }

  return null
}
