'use client'

import { cn } from '@/lib/utils'
import type { Hero } from '@/lib/dota-data'
import Image from 'next/image'
import { X } from 'lucide-react'

interface HeroSlotProps {
  hero: Hero | null
  isAlly: boolean
  isSelected: boolean
  position: number
  phase?: number
  isCurrentPhase?: boolean
  onSelect: () => void
  onClear: () => void
}

export function HeroSlot({ 
  hero, 
  isAlly, 
  isSelected, 
  position, 
  phase, 
  isCurrentPhase = false,
  onSelect, 
  onClear 
}: HeroSlotProps) {
  const handleLongPress = () => {
    if (hero) {
      onClear()
    }
  }

  return (
    <button
      onClick={onSelect}
      onContextMenu={(e) => {
        e.preventDefault()
        handleLongPress()
      }}
      className={cn(
        'relative w-11 h-11 md:w-12 md:h-12 rounded-md border-2 transition-all duration-200',
        'flex items-center justify-center overflow-hidden',
        'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0F1219]',
        isSelected && 'ring-2 ring-primary scale-105',
        // Empty slots
        !hero && isAlly && 'border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20',
        !hero && !isAlly && 'border-red-500/40 bg-red-500/10 hover:bg-red-500/20',
        // Current phase glow for empty slots
        !hero && isCurrentPhase && isAlly && 'border-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.4)]',
        !hero && isCurrentPhase && !isAlly && 'border-red-400 shadow-[0_0_8px_rgba(220,38,38,0.4)]',
        // Filled slots
        hero && isAlly && 'border-emerald-500/60',
        hero && !isAlly && 'border-red-500/60'
      )}
      aria-label={hero ? `${hero.localizedName} in position ${position + 1}` : `Empty ${isAlly ? 'ally' : 'enemy'} slot ${position + 1}`}
    >
      {hero ? (
        <>
          <Image
            src={hero.img}
            alt={hero.localizedName}
            fill
            className="object-cover"
            unoptimized
          />
          <div
            onClick={(e) => {
              e.stopPropagation()
              onClear()
            }}
            className={cn(
              'absolute top-0 right-0 w-4 h-4 flex items-center justify-center',
              'bg-background/80 rounded-bl-md cursor-pointer hover:bg-destructive transition-colors'
            )}
          >
            <X className="w-3 h-3" />
          </div>
        </>
      ) : (
        <span className="text-xs text-muted-foreground font-mono">{position + 1}</span>
      )}
    </button>
  )
}
