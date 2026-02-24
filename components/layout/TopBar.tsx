'use client'

import { Search, Share2 } from 'lucide-react'

export function TopBar() {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Circle Chart - Streaming Chart',
          url: window.location.href
        })
      } catch (error) {
        // User cancelled or error occurred
        console.error('Share failed:', error)
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href)
        alert('URL copied to clipboard!')
      } catch (error) {
        console.error('Clipboard failed:', error)
      }
    }
  }

  return (
    <div className="flex justify-end items-center px-6 py-2 bg-white border-b border-border-color gap-4 min-h-[40px]">
      <Link href="/login" className="text-xs text-text-secondary hover:text-text-primary transition-colors duration-200 no-underline">
        LOGIN
      </Link>

      <button
        onClick={() => {/* Search functionality */}}
        className="flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary transition-colors duration-200 bg-transparent border-none cursor-pointer"
      >
        <Search className="w-4 h-4" />
        <span>Search</span>
      </button>

      <button
        onClick={handleShare}
        className="flex items-center gap-1 px-3 py-1 bg-[#555] text-white border-none rounded-full text-xs cursor-pointer transition-colors duration-200 hover:bg-[#333]"
      >
        <Share2 className="w-3.5 h-3.5" />
        <span>Share</span>
      </button>
    </div>
  )
}

// Add Link import
import Link from 'next/link'
