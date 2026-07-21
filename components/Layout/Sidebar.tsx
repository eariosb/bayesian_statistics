'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { ChevronsLeft, ChevronsRight } from 'lucide-react'
import { ChapterList } from '@/components/Navigation/ChapterList'
import {
  TrackToggle,
  useTrack,
  getTrackChapters,
} from '@/components/Navigation/TrackToggle'
import type { Locale } from '@/types'
import { getDictionary } from '@/lib/i18n/dictionaries'

interface SidebarProps {
  locale: Locale
}

const MIN_WIDTH = 200
const MAX_WIDTH = 480
const DEFAULT_WIDTH = 280
const COLLAPSED_WIDTH = 0
const STORAGE_KEY = 'sidebar-width'
const COLLAPSED_KEY = 'sidebar-collapsed'

export function Sidebar({ locale }: SidebarProps) {
  const dict = getDictionary(locale)
  const [width, setWidth] = useState(DEFAULT_WIDTH)
  const [collapsed, setCollapsed] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const startXRef = useRef(0)
  const startWidthRef = useRef(0)
  const track = useTrack()
  const trackChapters = getTrackChapters(track)

  useEffect(() => {
    try {
      const savedWidth = localStorage.getItem(STORAGE_KEY)
      const savedCollapsed = localStorage.getItem(COLLAPSED_KEY)
      if (savedWidth)
        setWidth(
          Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, parseInt(savedWidth, 10)))
        )
      if (savedCollapsed === 'true') setCollapsed(true)
    } catch {
      // ignore
    }
  }, [])

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (collapsed) return
      e.preventDefault()
      setIsResizing(true)
      startXRef.current = e.clientX
      startWidthRef.current = width
      document.body.style.cursor = 'col-resize'
      document.body.style.userSelect = 'none'
    },
    [collapsed, width]
  )

  useEffect(() => {
    if (!isResizing) return

    const handleMouseMove = (e: MouseEvent) => {
      const delta = e.clientX - startXRef.current
      const newWidth = Math.max(
        MIN_WIDTH,
        Math.min(MAX_WIDTH, startWidthRef.current + delta)
      )
      setWidth(newWidth)
    }

    const handleMouseUp = () => {
      setIsResizing(false)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      try {
        localStorage.setItem(STORAGE_KEY, String(width))
      } catch {
        // ignore
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isResizing, width])

  const toggleCollapse = () => {
    const next = !collapsed
    setCollapsed(next)
    try {
      localStorage.setItem(COLLAPSED_KEY, String(next))
    } catch {
      // ignore
    }
  }

  const currentWidth = collapsed ? COLLAPSED_WIDTH : width

  return (
    <>
      <aside
        className="sidebar-scroll sticky top-14 hidden h-[calc(100vh-3.5rem)] shrink-0 overflow-y-auto overflow-x-hidden border-r border-border bg-bg transition-[width] duration-200 ease-in-out lg:block"
        style={{ width: currentWidth }}
        aria-label={dict.tableOfContents}
        aria-hidden={collapsed}
      >
        <div className="flex items-center justify-between border-b border-border px-md py-sm">
          <span className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
            {dict.tableOfContents}
          </span>
          <button
            onClick={toggleCollapse}
            className="flex h-[28px] w-[28px] items-center justify-center rounded text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expandir' : 'Colapsar'}
          >
            <ChevronsLeft size={16} />
          </button>
        </div>
        <div className={collapsed ? 'hidden' : 'block'}>
          <TrackToggle locale={locale} />
          <ChapterList locale={locale} chapterFilter={trackChapters} />
        </div>
      </aside>

      {/* Collapse/expand toggle button when collapsed */}
      {collapsed && (
        <button
          onClick={toggleCollapse}
          className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-10 shrink-0 items-center justify-center border-r border-border bg-bg text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text lg:flex"
          aria-label="Expand sidebar"
          title="Expandir menú"
        >
          <ChevronsRight size={18} />
        </button>
      )}

      {/* Resize handle */}
      {!collapsed && (
        <div
          onMouseDown={handleMouseDown}
          className={`sidebar-resize-handle hover:bg-accent/30 sticky top-14 hidden h-[calc(100vh-3.5rem)] w-1 shrink-0 cursor-col-resize bg-transparent transition-colors lg:block ${isResizing ? 'active' : ''}`}
          aria-hidden="true"
        />
      )}
    </>
  )
}
