'use client'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Play, Pause, RotateCcw } from 'lucide-react'

interface GameTimerProps {
  time: number // in minutes
  isRunning: boolean
  onStart: () => void
  onPause: () => void
  onReset: () => void
}

export function GameTimer({ time, isRunning, onStart, onPause, onReset }: GameTimerProps) {
  const formatTime = (totalMinutes: number) => {
    const minutes = Math.floor(totalMinutes)
    const seconds = Math.floor((totalMinutes % 1) * 60)
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <div className="glass rounded-lg p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Match Time</p>
          <div className="flex items-baseline gap-2">
            <span className={cn(
              'font-mono text-4xl font-bold tracking-tight',
              isRunning ? 'text-primary' : 'text-foreground'
            )}>
              {formatTime(time)}
            </span>
            {isRunning && (
              <span className="text-xs text-emerald-400 animate-pulse">LIVE</span>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          {!isRunning ? (
            <Button
              onClick={onStart}
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-500 text-white"
            >
              <Play className="w-4 h-4 mr-1" />
              Start
            </Button>
          ) : (
            <Button
              onClick={onPause}
              size="sm"
              variant="secondary"
            >
              <Pause className="w-4 h-4 mr-1" />
              Pause
            </Button>
          )}
          <Button
            onClick={onReset}
            size="sm"
            variant="outline"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
