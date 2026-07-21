'use client'

import { useState, useEffect } from 'react'
import { GraduationCap, Brain } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import type { Locale } from '@/types'
import { getDictionary } from '@/lib/i18n/dictionaries'

const STORAGE_KEY = 'course-track'

export type Track = 'A' | 'B'

export function getTrackChapters(track: Track): number[] {
  return track === 'A' ? [1, 2, 3, 4, 5, 6, 7, 8] : [9, 10, 11, 12, 13, 14]
}

export function TrackToggle({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)
  const [track, setTrack] = useState<Track>('A')

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'A' || saved === 'B') setTrack(saved)
    } catch {
      // ignore
    }
  }, [])

  const toggle = (newTrack: Track) => {
    setTrack(newTrack)
    try {
      localStorage.setItem(STORAGE_KEY, newTrack)
    } catch {
      // ignore
    }
    window.dispatchEvent(new CustomEvent('track-change', { detail: newTrack }))
  }

  return (
    <div className="mb-md rounded-lg border border-border bg-bg-secondary p-sm">
      <div className="flex gap-xs">
        <button
          onClick={() => toggle('A')}
          className={cn(
            'flex flex-1 items-center justify-center gap-1 rounded-md px-sm py-1.5 text-xs font-medium transition-colors',
            track === 'A'
              ? 'bg-blue-500 text-white'
              : 'text-text-secondary hover:bg-bg-secondary hover:text-text'
          )}
        >
          <GraduationCap size={14} />
          <span>{dict.trackA}</span>
        </button>
        <button
          onClick={() => toggle('B')}
          className={cn(
            'flex flex-1 items-center justify-center gap-1 rounded-md px-sm py-1.5 text-xs font-medium transition-colors',
            track === 'B'
              ? 'bg-purple-500 text-white'
              : 'text-text-secondary hover:bg-bg-secondary hover:text-text'
          )}
        >
          <Brain size={14} />
          <span>{dict.trackB}</span>
        </button>
      </div>
    </div>
  )
}

export function useTrack(): Track {
  const [track, setTrack] = useState<Track>('A')

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'A' || saved === 'B') setTrack(saved)
    } catch {
      // ignore
    }

    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as Track
      setTrack(detail)
    }
    window.addEventListener('track-change', handler)
    return () => window.removeEventListener('track-change', handler)
  }, [])

  return track
}
