'use client'

import { cn } from '@/lib/utils'
import type { DamageDistribution } from '@/lib/dota-data'

interface DamageAnalysisProps {
  distribution: DamageDistribution
}

export function DamageAnalysis({ distribution }: DamageAnalysisProps) {
  const damageTypes = [
    { type: 'Physical', value: distribution.physical, color: 'bg-orange-500', textColor: 'text-orange-400' },
    { type: 'Magical', value: distribution.magical, color: 'bg-blue-500', textColor: 'text-blue-400' },
    { type: 'Pure', value: distribution.pure, color: 'bg-purple-500', textColor: 'text-purple-400' },
  ]

  return (
    <div className="glass rounded-lg p-4">
      <h3 className="text-sm font-semibold text-foreground mb-3">Enemy Damage Distribution</h3>
      
      {/* Horizontal Bar */}
      <div className="flex h-4 rounded-full overflow-hidden mb-3">
        {damageTypes.map((dmg) => (
          dmg.value > 0 && (
            <div
              key={dmg.type}
              className={cn(dmg.color, 'transition-all duration-500')}
              style={{ width: `${dmg.value}%` }}
            />
          )
        ))}
      </div>

      {/* Legend */}
      <div className="flex justify-between">
        {damageTypes.map((dmg) => (
          <div key={dmg.type} className="flex items-center gap-2">
            <div className={cn('w-2 h-2 rounded-full', dmg.color)} />
            <span className="text-xs text-muted-foreground">{dmg.type}</span>
            <span className={cn('font-mono text-sm font-bold', dmg.textColor)}>
              {dmg.value}%
            </span>
          </div>
        ))}
      </div>

      {/* Recommendation */}
      <div className="mt-3 pt-3 border-t border-border/30">
        <p className="text-xs text-muted-foreground">
          {distribution.physical > distribution.magical 
            ? 'Priority: Build Armor items (Assault Cuirass, Shiva\'s Guard)'
            : distribution.magical > distribution.physical
            ? 'Priority: Build Magic Resist items (Black King Bar, Pipe of Insight)'
            : 'Balance both Armor and Magic Resist items'}
        </p>
      </div>
    </div>
  )
}
