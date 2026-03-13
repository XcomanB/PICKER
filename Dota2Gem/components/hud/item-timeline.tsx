'use client'

import { useRef, useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import type { ItemTiming } from '@/lib/dota-data'
import Image from 'next/image'

interface ItemTimelineProps {
  items: ItemTiming[]
  currentTime: number // in minutes
}

export function ItemTimeline({ items, currentTime }: ItemTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  // Auto-scroll to current time
  useEffect(() => {
    if (timelineRef.current) {
      const scrollPosition = (currentTime / 60) * timelineRef.current.scrollWidth
      timelineRef.current.scrollTo({
        left: scrollPosition - timelineRef.current.clientWidth / 2,
        behavior: 'smooth',
      })
    }
  }, [currentTime])

  const coreItems = items.filter((i) => i.category === 'core')
  const situationalItems = items.filter((i) => i.category === 'situational')
  const luxuryItems = items.filter((i) => i.category === 'luxury')

  const formatTime = (minutes: number) => {
    const mins = Math.floor(minutes)
    const secs = Math.floor((minutes % 1) * 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const isApproaching = (targetTime: number) => {
    return currentTime >= targetTime - 2 && currentTime <= targetTime
  }

  const isPassed = (targetTime: number) => {
    return currentTime > targetTime
  }

  return (
    <div className="glass rounded-lg p-4">
      <h3 className="text-sm font-semibold text-foreground mb-3">Item Timings</h3>

      {/* Timeline Container */}
      <div 
        ref={timelineRef}
        className="relative overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent"
      >
        {/* Time Scale */}
        <div className="relative h-6 mb-2" style={{ width: '1200px' }}>
          {Array.from({ length: 13 }, (_, i) => i * 5).map((minute) => (
            <div
              key={minute}
              className="absolute top-0 flex flex-col items-center"
              style={{ left: `${(minute / 60) * 100}%` }}
            >
              <div className="w-px h-2 bg-border" />
              <span className="text-xs text-muted-foreground font-mono mt-1">
                {minute}:00
              </span>
            </div>
          ))}
          
          {/* Current Time Indicator */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-primary timeline-indicator z-10"
            style={{ left: `${(currentTime / 60) * 100}%` }}
          >
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rounded-full" />
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-mono text-primary whitespace-nowrap">
              {formatTime(currentTime)}
            </div>
          </div>
        </div>

        {/* Item Tracks */}
        <div className="relative space-y-2" style={{ width: '1200px' }}>
          {/* Core Items Track */}
          <div className="relative h-14 bg-secondary/30 rounded">
            <span className="absolute left-2 top-1 text-xs text-emerald-400 font-medium">Core</span>
            {coreItems.map((item) => (
              <div
                key={item.id}
                className={cn(
                  'absolute top-1/2 -translate-y-1/2 transition-all cursor-pointer',
                  isApproaching(item.targetTime) && 'pulse-gold',
                  isPassed(item.targetTime) && 'opacity-50'
                )}
                style={{ left: `${(item.targetTime / 60) * 100}%` }}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className="relative w-10 h-10 rounded border-2 border-emerald-500/50 overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                {hoveredItem === item.id && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-40 p-2 bg-popover rounded-lg shadow-lg z-20">
                    <p className="text-sm font-medium text-foreground">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Target: {item.targetTime} min</p>
                    <p className="text-xs text-primary">GPM needed: {item.gpm}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Situational Items Track */}
          <div className="relative h-14 bg-secondary/30 rounded">
            <span className="absolute left-2 top-1 text-xs text-primary font-medium">Situational</span>
            {situationalItems.map((item) => (
              <div
                key={item.id}
                className={cn(
                  'absolute top-1/2 -translate-y-1/2 transition-all cursor-pointer',
                  isApproaching(item.targetTime) && 'pulse-gold',
                  isPassed(item.targetTime) && 'opacity-50'
                )}
                style={{ left: `${(item.targetTime / 60) * 100}%` }}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className="relative w-10 h-10 rounded border-2 border-primary/50 border-dashed overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                {hoveredItem === item.id && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-popover rounded-lg shadow-lg z-20">
                    <p className="text-sm font-medium text-foreground">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Target: {item.targetTime} min</p>
                    {item.note && <p className="text-xs text-primary mt-1">{item.note}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Luxury Items Track */}
          <div className="relative h-14 bg-secondary/30 rounded">
            <span className="absolute left-2 top-1 text-xs text-purple-400 font-medium">Luxury</span>
            {luxuryItems.map((item) => (
              <div
                key={item.id}
                className={cn(
                  'absolute top-1/2 -translate-y-1/2 transition-all cursor-pointer',
                  isApproaching(item.targetTime) && 'pulse-gold'
                )}
                style={{ left: `${(item.targetTime / 60) * 100}%` }}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className="relative w-10 h-10 rounded border-2 border-purple-500/50 overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                {hoveredItem === item.id && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-40 p-2 bg-popover rounded-lg shadow-lg z-20">
                    <p className="text-sm font-medium text-foreground">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Target: {item.targetTime} min</p>
                    <p className="text-xs text-purple-400">Late game item</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-4 mt-4 pt-3 border-t border-border/30">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded border-2 border-emerald-500" />
          <span className="text-xs text-muted-foreground">Core</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded border-2 border-primary border-dashed" />
          <span className="text-xs text-muted-foreground">Situational</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded border-2 border-purple-500" />
          <span className="text-xs text-muted-foreground">Luxury</span>
        </div>
      </div>
    </div>
  )
}
