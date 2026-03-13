'use client'

import { cn } from '@/lib/utils'

interface PowerBalanceProps {
  balance: {
    early: number
    mid: number
    late: number
  }
}

export function PowerBalance({ balance }: PowerBalanceProps) {
  const phases = [
    { name: 'Early Game', time: '0-15 min', value: balance.early },
    { name: 'Mid Game', time: '15-35 min', value: balance.mid },
    { name: 'Late Game', time: '35+ min', value: balance.late },
  ]

  return (
    <div className="glass rounded-lg p-4">
      <h3 className="text-sm font-semibold text-foreground mb-3">Power Balance</h3>
      
      <div className="space-y-3">
        {phases.map((phase) => (
          <div key={phase.name}>
            <div className="flex justify-between mb-1">
              <span className="text-xs text-muted-foreground">{phase.name}</span>
              <span className="text-xs text-muted-foreground">{phase.time}</span>
            </div>
            
            <div className="relative h-3 bg-secondary rounded-full overflow-hidden">
              {/* Enemy side (red) */}
              <div 
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-red-600 to-red-500/50"
                style={{ width: `${100 - phase.value}%` }}
              />
              {/* Ally side (green) */}
              <div 
                className="absolute right-0 top-0 h-full bg-gradient-to-l from-emerald-500 to-emerald-500/50"
                style={{ width: `${phase.value}%` }}
              />
              {/* Center marker */}
              <div className="absolute left-1/2 top-0 w-0.5 h-full bg-foreground/30" />
            </div>

            <div className="flex justify-between mt-1">
              <span className={cn(
                'font-mono text-xs font-bold',
                phase.value < 50 ? 'text-red-400' : 'text-muted-foreground'
              )}>
                Enemy {(100 - phase.value).toFixed(0)}%
              </span>
              <span className={cn(
                'font-mono text-xs font-bold',
                phase.value > 50 ? 'text-emerald-400' : 'text-muted-foreground'
              )}>
                Ally {phase.value.toFixed(0)}%
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Strategy Recommendation */}
      <div className="mt-4 pt-3 border-t border-border/30">
        <p className="text-xs text-primary font-medium">
          {balance.early > 55 
            ? 'Strategy: Push advantage early, end fast'
            : balance.late > 55 
            ? 'Strategy: Farm safely, scale to late game'
            : 'Strategy: Play for objectives, adapt to game flow'}
        </p>
      </div>
    </div>
  )
}
