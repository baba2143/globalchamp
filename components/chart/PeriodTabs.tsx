'use client'

import { useState } from 'react'

type PeriodType = 'weekly' | 'monthly' | 'first-half' | 'yearly'

export function PeriodTabs() {
  const [activePeriod, setActivePeriod] = useState<PeriodType>('weekly')

  const periods: { id: PeriodType; label: string }[] = [
    { id: 'weekly', label: 'Weekly' },
    { id: 'monthly', label: 'Monthly' },
    { id: 'first-half', label: 'First Half' },
    { id: 'yearly', label: 'Yearly' },
  ]

  return (
    <div className="flex items-center gap-1.5 px-6 py-3 border-b-2 border-border-color flex-wrap">
      {periods.map((period) => (
        <button
          key={period.id}
          onClick={() => setActivePeriod(period.id)}
          className={`
            inline-block py-1.5 px-5 border rounded-full text-[13px]
            transition-all duration-200
            ${activePeriod === period.id
              ? 'bg-chart-header-bg text-white border-chart-header-bg font-semibold'
              : 'bg-white text-text-secondary border-border-color hover:border-[#999] hover:text-text-primary'
            }
          `}
        >
          {period.label}
        </button>
      ))}

      {/* Date Selector */}
      <div className="ml-auto">
        <select className="px-3 py-1.5 border border-border-color rounded text-xs text-text-secondary bg-white cursor-pointer font-[inherit] outline-none focus:border-[#999]">
          <option value="">Date Select</option>
          <option value="07" defaultChecked>2026.02.08~2026.02.14 (07)</option>
          <option value="06">2026.02.01~2026.02.07 (06)</option>
          <option value="05">2026.01.25~2026.01.31 (05)</option>
          <option value="04">2026.01.18~2026.01.24 (04)</option>
          <option value="03">2026.01.11~2026.01.17 (03)</option>
          <option value="02">2026.01.04~2026.01.10 (02)</option>
          <option value="01">2025.12.28~2026.01.03 (01)</option>
        </select>
      </div>
    </div>
  )
}
