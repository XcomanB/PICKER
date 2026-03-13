'use client'

import { cn } from '@/lib/utils'
import type { HeroRecommendation } from '@/lib/dota-data'
import Image from 'next/image'
import { Sparkles } from 'lucide-react'

interface RecommendationsPanelProps {
  recommendations: HeroRecommendation[]
  onSelectHero: (recommendation: HeroRecommendation) => void
}

export function RecommendationsPanel({ recommendations, onSelectHero }: RecommendationsPanelProps) {
  if (recommendations.length === 0) {
    return (
      <div className="glass rounded-lg p-6 text-center flex-1 flex flex-col items-center justify-center min-h-[200px]">
        <Sparkles className="w-8 h-8 text-muted-foreground/50 mb-3" />
        <p className="text-sm text-muted-foreground">Pick enemy heroes to get</p>
        <p className="text-sm font-medium text-foreground">AI Recommendations</p>
      </div>
    )
  }

  return (
    <div className="glass rounded-lg p-3 flex-1 flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <h3 className="text-sm font-semibold text-foreground">Recommended Picks</h3>
      </div>

      <div className="flex flex-col gap-2 flex-1">
        {recommendations.map((rec, index) => (
          <button
            key={rec.hero.id}
            onClick={() => onSelectHero(rec)}
            className={cn(
              'flex items-center gap-2 p-2 rounded-lg transition-all',
              'bg-secondary/50 hover:bg-secondary border border-border/30 hover:border-primary/40',
              'text-left group',
              index === 0 && 'border-primary/30 bg-primary/5'
            )}
          >
            {/* Rank */}
            <div className={cn(
              'w-5 h-5 flex items-center justify-center rounded text-xs font-bold font-mono',
              index === 0 ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'
            )}>
              {index + 1}
            </div>

            {/* Hero Icon */}
            <div className="relative w-10 h-8 rounded overflow-hidden border border-border/30 flex-shrink-0">
              <Image
                src={rec.hero.img}
                alt={rec.hero.localizedName}
                fill
                className="object-cover"
                unoptimized
              />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <span className="font-medium text-sm text-foreground truncate block">
                {rec.hero.localizedName}
              </span>
              <p className={cn(
                'text-xs truncate',
                rec.advantage > 0 ? 'text-emerald-400' : 'text-muted-foreground'
              )}>
                {rec.reason}
              </p>
            </div>

            {/* Win Probability */}
            <div className="text-right flex-shrink-0">
              <span className={cn(
                'font-mono text-base font-bold block',
                rec.winProbability >= 52 ? 'text-emerald-400' : 
                rec.winProbability >= 50 ? 'text-primary' : 
                'text-muted-foreground'
              )}>
                {rec.winProbability.toFixed(1)}%
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
