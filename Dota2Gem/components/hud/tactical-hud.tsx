'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { GameTimer } from './game-timer'
import { DamageAnalysis } from './damage-analysis'
import { PowerBalance } from './power-balance'
import { ItemTimeline } from './item-timeline'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Shield, Sword } from 'lucide-react'
import { 
  calculateDamageDistribution, 
  calculatePowerBalance,
  generateItemTimings,
  type Hero 
} from '@/lib/dota-data'
import Image from 'next/image'

interface TacticalHudProps {
  allyPicks: (Hero | null)[]
  enemyPicks: (Hero | null)[]
  onBack: () => void
}

export function TacticalHud({ allyPicks, enemyPicks, onBack }: TacticalHudProps) {
  const [currentTime, setCurrentTime] = useState(0) // in minutes
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // Timer logic
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => prev + 1/60) // Increment by 1 second (1/60 of a minute)
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning])

  const handleStart = useCallback(() => setIsRunning(true), [])
  const handlePause = useCallback(() => setIsRunning(false), [])
  const handleReset = useCallback(() => {
    setIsRunning(false)
    setCurrentTime(0)
  }, [])

  // Calculate stats based on picks
  const damageDistribution = calculateDamageDistribution(enemyPicks)
  const powerBalance = calculatePowerBalance(allyPicks, enemyPicks)
  
  // Get item timings for the first ally carry
  const allyCarry = allyPicks.find((h) => h?.roles.includes('Carry')) || allyPicks.find((h) => h !== null)
  const itemTimings = allyCarry ? generateItemTimings(allyCarry) : []

  return (
    <div className="flex flex-col h-full gap-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button
          onClick={onBack}
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Draft
        </Button>
      </div>

      {/* Team Display */}
      <div className="glass rounded-lg p-3">
        <div className="flex items-center justify-between gap-4">
          {/* Allies */}
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <div className="flex gap-1">
              {allyPicks.map((hero, i) => (
                <div key={`ally-${i}`} className="w-8 h-8 rounded overflow-hidden border border-emerald-500/30">
                  {hero ? (
                    <Image
                      src={hero.img}
                      alt={hero.localizedName}
                      width={32}
                      height={32}
                      className="object-cover"
                      unoptimized
                    />
                  ) : (
                    <div className="w-full h-full bg-emerald-500/10" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <span className="text-muted-foreground text-sm font-medium">VS</span>

          {/* Enemies */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {enemyPicks.map((hero, i) => (
                <div key={`enemy-${i}`} className="w-8 h-8 rounded overflow-hidden border border-red-500/30">
                  {hero ? (
                    <Image
                      src={hero.img}
                      alt={hero.localizedName}
                      width={32}
                      height={32}
                      className="object-cover"
                      unoptimized
                    />
                  ) : (
                    <div className="w-full h-full bg-red-500/10" />
                  )}
                </div>
              ))}
            </div>
            <Sword className="w-4 h-4 text-red-400" />
          </div>
        </div>
      </div>

      {/* Timer */}
      <GameTimer
        time={currentTime}
        isRunning={isRunning}
        onStart={handleStart}
        onPause={handlePause}
        onReset={handleReset}
      />

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 gap-3">
        <DamageAnalysis distribution={damageDistribution} />
        <PowerBalance balance={powerBalance} />
      </div>

      {/* Item Timeline */}
      {allyCarry && (
        <div className="flex-1 overflow-hidden">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Item Build for</span>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded overflow-hidden">
                <Image
                  src={allyCarry.img}
                  alt={allyCarry.localizedName}
                  width={24}
                  height={24}
                  className="object-cover"
                  unoptimized
                />
              </div>
              <span className="text-sm font-medium text-foreground">{allyCarry.localizedName}</span>
            </div>
          </div>
          <ItemTimeline items={itemTimings} currentTime={currentTime} />
        </div>
      )}

      {/* Quick Tips */}
      <div className="glass rounded-lg p-3">
        <h4 className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Critical Reminders</h4>
        <div className="flex flex-wrap gap-2">
          {currentTime < 5 && (
            <span className="px-2 py-1 text-xs bg-primary/20 text-primary rounded">
              Stack camps at :53
            </span>
          )}
          {currentTime >= 10 && currentTime < 12 && (
            <span className="px-2 py-1 text-xs bg-emerald-500/20 text-emerald-400 rounded pulse-gold">
              First Tormentor spawns at 10:00
            </span>
          )}
          {currentTime >= 20 && currentTime < 22 && (
            <span className="px-2 py-1 text-xs bg-primary/20 text-primary rounded pulse-gold">
              Roshan timing - coordinate with team
            </span>
          )}
          {currentTime >= 25 && itemTimings.some(i => i.id === 'black_king_bar' && !i.note) && (
            <span className="px-2 py-1 text-xs bg-red-500/20 text-red-400 rounded">
              BKB timing critical
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
