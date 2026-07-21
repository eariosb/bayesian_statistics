'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { ChapterList } from '@/components/Navigation/ChapterList'
import {
  TrackToggle,
  useTrack,
  getTrackChapters,
} from '@/components/Navigation/TrackToggle'
import type { Locale } from '@/types'
import { getDictionary } from '@/lib/i18n/dictionaries'

interface MobileSidebarProps {
  locale: Locale
}

export function MobileSidebar({ locale }: MobileSidebarProps) {
  const [open, setOpen] = useState(false)
  const dict = getDictionary(locale)
  const track = useTrack()
  const trackChapters = getTrackChapters(track)

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex h-[44px] w-[44px] items-center justify-center rounded-md text-text-secondary hover:bg-bg-secondary hover:text-text lg:hidden"
        aria-label={dict.tableOfContents}
      >
        <Menu size={20} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="w-sidebar absolute left-0 top-0 h-full overflow-y-auto border-r border-border bg-bg"
            aria-label={dict.tableOfContents}
          >
            <div className="flex h-14 items-center justify-between border-b border-border px-md">
              <span className="text-sm font-semibold text-text">
                {dict.tableOfContents}
              </span>
              <button
                onClick={() => setOpen(false)}
                className="flex h-[44px] w-[44px] items-center justify-center rounded-md text-text-secondary hover:text-text"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-md">
              <TrackToggle locale={locale} />
            </div>
            <ChapterList locale={locale} chapterFilter={trackChapters} />
          </aside>
        </div>
      )}
    </>
  )
}
