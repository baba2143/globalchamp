import { Sidebar } from '@/components/layout/Sidebar'
import { TopBar } from '@/components/layout/TopBar'
import { Footer } from '@/components/layout/Footer'
import { ChartTable } from '@/components/chart/ChartTable'
import { PeriodTabs } from '@/components/chart/PeriodTabs'
import { Search, Share2 } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex min-h-screen bg-[#f0f0f0]">
      <Sidebar />

      {/* Main Content */}
      <main className="ml-[185px] tablet:ml-[140px] mobile:ml-0 flex-1 bg-white min-h-screen flex flex-col">
        <TopBar />

        {/* Chart Header */}
        <div className="px-6 pt-5 pb-2">
          <span className="inline-block bg-accent-cyan text-white text-[11px] font-bold px-3 py-1 rounded tracking-wide">
            CHART
          </span>
          <h1 className="text-4xl tablet:text-2xl font-bold text-text-primary mt-2 -tracking-wider">
            Streaming Chart
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            2026 Weeks 07
          </p>
        </div>

        {/* Action Row (Search & Share buttons) */}
        <div className="flex gap-2 px-6 py-3">
          <button className="flex items-center gap-1.5 px-4 py-1.5 bg-[#555] text-white border-none rounded-full text-[13px] cursor-pointer transition-all duration-200 hover:bg-[#333]">
            <Search className="w-3.5 h-3.5" />
            <span>Search</span>
          </button>
          <button className="flex items-center gap-1.5 px-4 py-1.5 bg-[#777] text-white border-none rounded-full text-[13px] cursor-pointer transition-all duration-200 hover:bg-[#555]">
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>

        {/* Chart Info */}
        <div className="px-6 py-2 pb-3 border-b border-border-color">
          <p className="text-xs text-text-secondary leading-relaxed">
            순위집계 : 스트리밍 사용량에 따라 집계
          </p>
          <p className="text-xs text-text-secondary leading-relaxed">
            <span className="text-new-label font-semibold">new</span> : 차트에 새롭게 진입한 곡(앨범) &nbsp;|&nbsp; <span className="text-hot-label font-semibold">HOT</span> : 100위 이상 순위 상승한 곡(앨범)
          </p>
          <p className="text-xs text-text-secondary leading-relaxed">
            Ranking System : Streaming usage volume in Korea.
          </p>
          <p className="text-xs text-text-secondary leading-relaxed">
            <span className="text-new-label font-semibold">new</span> : Newly entered &nbsp;|&nbsp; <span className="text-hot-label font-semibold">HOT</span> : Jumped up over 100 ranks
          </p>
        </div>

        {/* Period Tabs */}
        <PeriodTabs />

        {/* Chart Table */}
        <ChartTable />

        {/* Footer */}
        <Footer />
      </main>
    </div>
  )
}
