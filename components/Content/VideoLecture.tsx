'use client'

import { useState } from 'react'
import { Youtube, ChevronDown, ChevronRight } from 'lucide-react'
import type { Locale } from '@/types'
import { getDictionary } from '@/lib/i18n/dictionaries'

interface VideoLectureProps {
  youtubeId: string
  title?: string
  locale?: Locale
}

export function VideoLecture({
  youtubeId,
  title,
  locale = 'en',
}: VideoLectureProps) {
  const [expanded, setExpanded] = useState(false)
  const dict = getDictionary(locale)

  return (
    <div className="my-lg overflow-hidden rounded-lg border border-border shadow-soft">
      <button
        onClick={() => setExpanded(!expanded)}
        className="hover:bg-bg-secondary/80 flex w-full items-center justify-between bg-bg-secondary px-md py-sm transition-colors"
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-sm">
          {expanded ? (
            <ChevronDown size={16} className="text-text-secondary" />
          ) : (
            <ChevronRight size={16} className="text-text-secondary" />
          )}
          <Youtube size={18} className="text-red-600" />
          <span className="text-sm font-medium text-text">
            {title || dict.lectureVideo}
          </span>
        </div>
        <span className="text-xs text-text-secondary">
          {expanded ? dict.closeVideo : dict.watchVideo}
        </span>
      </button>

      {expanded && (
        <div className="aspect-video w-full bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={title || dict.lectureVideo}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      )}
    </div>
  )
}
