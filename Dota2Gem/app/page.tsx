'use client'

import { useState } from 'react'
import { DraftPhase } from '@/components/draft/draft-phase'
import { TacticalHud } from '@/components/hud/tactical-hud'
import type { Hero } from '@/lib/dota-data'

type Phase = 'draft' | 'match'

export default function Home() {
  const [phase, setPhase] = useState<Phase>('draft')
  const [allyPicks, setAllyPicks] = useState<(Hero | null)[]>(Array(5).fill(null))
  const [enemyPicks, setEnemyPicks] = useState<(Hero | null)[]>(Array(5).fill(null))

  const handleStartMatch = (allies: (Hero | null)[], enemies: (Hero | null)[]) => {
    setAllyPicks(allies)
    setEnemyPicks(enemies)
    setPhase('match')
  }

  const handleBackToDraft = () => {
    setPhase('draft')
  }

  return (
    <main className="min-h-screen p-3 md:p-4 lg:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <header className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-foreground tracking-tight">
            Dota 2 Draft Assistant
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground">
            {phase === 'draft' 
              ? 'Select heroes to get AI recommendations' 
              : 'Real-time match analysis and item timings'}
          </p>
        </div>

        {/* Phase Indicator */}
        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 text-xs font-medium rounded-full ${
            phase === 'draft' 
              ? 'bg-primary/20 text-primary' 
              : 'bg-emerald-500/20 text-emerald-400'
          }`}>
            {phase === 'draft' ? 'Draft Phase' : 'Match Phase'}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <div className="h-[calc(100vh-120px)]">
        {phase === 'draft' ? (
          <DraftPhase onStartMatch={handleStartMatch} />
        ) : (
          <TacticalHud 
            allyPicks={allyPicks} 
            enemyPicks={enemyPicks} 
            onBack={handleBackToDraft} 
          />
        )}
      </div>
    </main>
  )
}
