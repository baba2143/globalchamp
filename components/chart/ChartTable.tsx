import { ChartRow } from './ChartRow'
import { CHART_DATA } from '@/lib/constants/chartData'

export function ChartTable() {
  return (
    <div className="overflow-x-auto flex-1">
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr className="bg-chart-header-bg text-white">
            <th className="py-3 px-4 text-left text-[13px] font-medium tracking-wide whitespace-nowrap text-center w-[100px]">
              Rank
            </th>
            <th className="py-3 px-4 text-left text-[13px] font-medium tracking-wide whitespace-nowrap min-w-[300px]">
              Title/Artist/Album
            </th>
            <th className="py-3 px-4 text-left text-[13px] font-medium tracking-wide whitespace-nowrap min-w-[200px] mobile:hidden">
              Production/Distribution
            </th>
            <th className="py-3 px-4 text-center text-[13px] font-medium tracking-wide whitespace-nowrap w-[80px] mobile:hidden">
              Play
            </th>
          </tr>
        </thead>
        <tbody>
          {CHART_DATA.map((entry, index) => (
            <ChartRow key={`${entry.rank}-${index}`} entry={entry} index={index} />
          ))}
        </tbody>
      </table>
    </div>
  )
}
