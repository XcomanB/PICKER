'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { cn } from '@/lib/utils'
import { HeroSlot } from './hero-slot'
import { HeroGrid } from './hero-grid'
import { RecommendationsPanel } from './recommendations-panel'
import { generateRecommendations, type Hero, type HeroRecommendation } from '@/lib/dota-data'
import { Button } from '@/components/ui/button'
import { ChevronRight, Users, Swords, RotateCcw } from 'lucide-react'

interface DraftPhaseProps {
  onStartMatch: (allyPicks: (Hero | null)[], enemyPicks: (Hero | null)[]) => void
}

// Dota 2 draft order: Phase 1 (2+2), Phase 2 (2+2), Phase 3 (1+1)
// Slots: [0,1] = Phase 1, [2,3] = Phase 2, [4] = Phase 3
const DRAFT_PHASES = [
  { phase: 1, slots: [0, 1], label: 'Phase 1' },
  { phase: 2, slots: [2, 3], label: 'Phase 2' },
  { phase: 3, slots: [4], label: 'Phase 3' },
]

function getPhaseForSlot(slotIndex: number): number {
  if (slotIndex <= 1) return 1
  if (slotIndex <= 3) return 2
  return 3
}

export function DraftPhase({ onStartMatch }: DraftPhaseProps) {
  const [allyPicks, setAllyPicks] = useState<(Hero | null)[]>(Array(5).fill(null))
  const [enemyPicks, setEnemyPicks] = useState<(Hero | null)[]>(Array(5).fill(null))
  const [selectedSlot, setSelectedSlot] = useState<{ team: 'ally' | 'enemy'; index: number } | null>(null)
  const [recommendations, setRecommendations] = useState<HeroRecommendation[]>([])

  // Determine current phase based on picks
  const currentPhase = useMemo(() => {
    const allyCount = allyPicks.filter(p => p !== null).length
    const enemyCount = enemyPicks.filter(p => p !== null).length
    
    // Phase 1: Both teams need 2 picks
    if (enemyCount < 2 || allyCount < 2) return 1
    // Phase 2: Both teams need 4 picks
    if (enemyCount < 4 || allyCount < 4) return 2
    // Phase 3: Both teams need 5 picks
    return 3
  }, [allyPicks, enemyPicks])

  // Regenerate recommendations when picks change
  useEffect(() => {
    const hasEnemyPicks = enemyPicks.some((p) => p !== null)
    if (hasEnemyPicks) {
      const recs = generateRecommendations(allyPicks, enemyPicks)
      setRecommendations(recs)
    } else {
      setRecommendations([])
    }
  }, [allyPicks, enemyPicks])

  const handleSelectHero = useCallback((hero: Hero) => {
    if (selectedSlot) {
      // Direct slot selection
      if (selectedSlot.team === 'ally') {
        setAllyPicks((prev) => {
          const next = [...prev]
          next[selectedSlot.index] = hero
          return next
        })
      } else {
        setEnemyPicks((prev) => {
          const next = [...prev]
          next[selectedSlot.index] = hero
          return next
        })
      }
      setSelectedSlot(null)
      return
    }

    // Auto-fill based on current phase - enemy first, then ally
    const currentPhaseData = DRAFT_PHASES.find(p => p.phase === currentPhase)
    if (!currentPhaseData) return

    // Try to fill enemy slots first in current phase
    for (const slotIdx of currentPhaseData.slots) {
      if (enemyPicks[slotIdx] === null) {
        setEnemyPicks((prev) => {
          const next = [...prev]
          next[slotIdx] = hero
          return next
        })
        return
      }
    }

    // Then try ally slots in current phase
    for (const slotIdx of currentPhaseData.slots) {
      if (allyPicks[slotIdx] === null) {
        setAllyPicks((prev) => {
          const next = [...prev]
          next[slotIdx] = hero
          return next
        })
        return
      }
    }

    // Fallback: find any empty enemy slot
    const emptyEnemyIndex = enemyPicks.findIndex((p) => p === null)
    if (emptyEnemyIndex !== -1) {
      setEnemyPicks((prev) => {
        const next = [...prev]
        next[emptyEnemyIndex] = hero
        return next
      })
      return
    }

    // Fallback: find any empty ally slot
    const emptyAllyIndex = allyPicks.findIndex((p) => p === null)
    if (emptyAllyIndex !== -1) {
      setAllyPicks((prev) => {
        const next = [...prev]
        next[emptyAllyIndex] = hero
        return next
      })
    }
  }, [selectedSlot, currentPhase, allyPicks, enemyPicks])

  const handleRecommendationSelect = (rec: HeroRecommendation) => {
    // Find empty ally slot in current phase first
    const currentPhaseData = DRAFT_PHASES.find(p => p.phase === currentPhase)
    if (currentPhaseData) {
      for (const slotIdx of currentPhaseData.slots) {
        if (allyPicks[slotIdx] === null) {
          setAllyPicks((prev) => {
            const next = [...prev]
            next[slotIdx] = rec.hero
            return next
          })
          return
        }
      }
    }

    // Fallback to any empty ally slot
    const emptyAllyIndex = allyPicks.findIndex((p) => p === null)
    if (emptyAllyIndex !== -1) {
      setAllyPicks((prev) => {
        const next = [...prev]
        next[emptyAllyIndex] = rec.hero
        return next
      })
    }
  }

  const handleClearSlot = (team: 'ally' | 'enemy', index: number) => {
    if (team === 'ally') {
      setAllyPicks((prev) => {
        const next = [...prev]
        next[index] = null
        return next
      })
    } else {
      setEnemyPicks((prev) => {
        const next = [...prev]
        next[index] = null
        return next
      })
    }
  }

  const handleReset = () => {
    setAllyPicks(Array(5).fill(null))
    setEnemyPicks(Array(5).fill(null))
    setSelectedSlot(null)
    setRecommendations([])
  }

  const disabledHeroes = [
    ...allyPicks.filter((h): h is Hero => h !== null).map((h) => h.id),
    ...enemyPicks.filter((h): h is Hero => h !== null).map((h) => h.id),
  ]

  const canStartMatch = allyPicks.some((p) => p !== null) && enemyPicks.some((p) => p !== null)

  return (
    <div className="flex flex-col lg:flex-row h-full gap-3">
      {/* Left Section: Teams + Hero Grid */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Team Slots Panel */}
        <div className="glass rounded-lg p-4 mb-3">
          {/* Phase Indicator */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              {DRAFT_PHASES.map((phase) => (
                <div
                  key={phase.phase}
                  className={cn(
                    'px-3 py-1 rounded-full text-xs font-medium transition-colors',
                    currentPhase === phase.phase
                      ? 'bg-primary text-primary-foreground'
                      : currentPhase > phase.phase
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-secondary text-muted-foreground'
                  )}
                >
                  {phase.label} ({phase.slots.length})
                </div>
              ))}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              Reset
            </Button>
          </div>

          {/* Enemies Row - First because in draft you see enemy picks first */}
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-2 min-w-[80px]">
              <Swords className="w-4 h-4 text-red-400" />
              <span className="text-sm font-medium text-red-400">Enemy</span>
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {enemyPicks.map((hero, index) => (
                <div key={`enemy-${index}`} className="relative">
                  {/* Phase separator */}
                  {index === 2 && <div className="absolute -left-1 top-0 bottom-0 w-px bg-border/50" />}
                  {index === 4 && <div className="absolute -left-1 top-0 bottom-0 w-px bg-border/50" />}
                  <HeroSlot
                    hero={hero}
                    isAlly={false}
                    isSelected={selectedSlot?.team === 'enemy' && selectedSlot.index === index}
                    position={index}
                    phase={getPhaseForSlot(index)}
                    isCurrentPhase={currentPhase === getPhaseForSlot(index)}
                    onSelect={() => setSelectedSlot({ team: 'enemy', index })}
                    onClear={() => handleClearSlot('enemy', index)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Allies Row */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 min-w-[80px]">
              <Users className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-medium text-emerald-400">Ally</span>
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {allyPicks.map((hero, index) => (
                <div key={`ally-${index}`} className="relative">
                  {index === 2 && <div className="absolute -left-1 top-0 bottom-0 w-px bg-border/50" />}
                  {index === 4 && <div className="absolute -left-1 top-0 bottom-0 w-px bg-border/50" />}
                  <HeroSlot
                    hero={hero}
                    isAlly={true}
                    isSelected={selectedSlot?.team === 'ally' && selectedSlot.index === index}
                    position={index}
                    phase={getPhaseForSlot(index)}
                    isCurrentPhase={currentPhase === getPhaseForSlot(index)}
                    onSelect={() => setSelectedSlot({ team: 'ally', index })}
                    onClear={() => handleClearSlot('ally', index)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Selection hint */}
          {selectedSlot && (
            <p className="text-xs text-primary mt-3">
              Selecting for {selectedSlot.team === 'ally' ? 'ally' : 'enemy'} slot {selectedSlot.index + 1}
            </p>
          )}
        </div>

        {/* Hero Grid */}
        <div className="flex-1 glass rounded-lg p-3 overflow-hidden min-h-[300px]">
          <HeroGrid
            onSelectHero={handleSelectHero}
            disabledHeroes={disabledHeroes}
          />
        </div>
      </div>

      {/* Right Section: Recommendations + Actions */}
      <div className="lg:w-80 flex-shrink-0 flex flex-col gap-3">
        <RecommendationsPanel
          recommendations={recommendations}
          onSelectHero={handleRecommendationSelect}
        />

        {/* Start Match Button */}
        <Button
          onClick={() => onStartMatch(allyPicks, enemyPicks)}
          disabled={!canStartMatch}
          className={cn(
            'w-full h-12 text-base font-semibold',
            canStartMatch && 'bg-primary hover:bg-primary/90'
          )}
        >
          Start Match Analysis
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  )
}
