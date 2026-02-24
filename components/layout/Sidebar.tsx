'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from '@/styles/gradients.module.css'
import { CHART_TYPES, NAV_SECTIONS } from '@/lib/constants/chartTypes'

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className={`
      fixed left-0 top-0 bottom-0 z-50
      w-[185px] tablet:w-[140px] mobile:hidden
      overflow-y-auto overflow-x-hidden
      ${styles.sidebarGradient}
    `}>
      {/* Logo */}
      <div className="px-4 py-5 tablet:px-3 tablet:py-4 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2.5 tablet:gap-2 text-white no-underline">
          <div className="flex-shrink-0">
            <svg viewBox="0 0 60 60" width="48" height="48" className="tablet:w-10 tablet:h-10">
              <circle cx="30" cy="30" r="28" fill="none" stroke="white" strokeWidth="2"/>
              <circle cx="30" cy="30" r="20" fill="none" stroke="white" strokeWidth="1.5"/>
              <circle cx="30" cy="30" r="12" fill="none" stroke="white" strokeWidth="1.5"/>
              <circle cx="30" cy="30" r="4" fill="white"/>
            </svg>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[13px] tablet:text-[11px] font-bold tracking-wide">CIRCLE</span>
            <span className="text-[13px] tablet:text-[11px] font-bold tracking-wide">CHART</span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="py-2">
        {NAV_SECTIONS.map((section) => (
          <div key={section.id} className="mb-1">
            <div className={`
              px-4 tablet:px-3 py-2.5 tablet:py-2
              text-xs tablet:text-[10px] font-bold tracking-wide
              cursor-pointer transition-colors duration-200
              ${section.isActive ? 'text-white' : 'text-white/90 hover:text-white'}
            `}>
              {section.title}
            </div>

            {/* Chart list - only show for CHART section */}
            {section.id === 'chart' && (
              <ul className="list-none p-0 m-0">
                {CHART_TYPES.map((chart) => {
                  const isActive = pathname === `/charts/${chart.id}` ||
                                 (pathname === '/' && chart.id === 'streaming')

                  return (
                    <li key={chart.id}>
                      <Link
                        href={chart.id === 'streaming' ? '/' : `/charts/${chart.id}`}
                        className={`
                          block py-1.5 px-3 pl-5 tablet:pl-4
                          text-[11px] tablet:text-[10px]
                          transition-all duration-200
                          border-l-[3px] border-transparent
                          whitespace-nowrap overflow-hidden text-ellipsis
                          ${isActive
                            ? 'text-white bg-white/15 border-l-white font-semibold'
                            : 'text-white/70 hover:text-white hover:bg-white/8'
                          }
                        `}
                      >
                        {chart.name}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        ))}
      </nav>
    </aside>
  )
}
