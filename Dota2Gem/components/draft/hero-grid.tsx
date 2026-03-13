'use client'

import { useState, useMemo } from 'react'
import { cn } from '@/lib/utils'
import { heroes, type Hero, type HeroAttribute } from '@/lib/dota-data'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import Image from 'next/image'

interface HeroGridProps {
  onSelectHero: (hero: Hero) => void
  disabledHeroes: number[]
}

const attributeFilters: { value: HeroAttribute | 'all'; label: string; color: string }[] = [
  { value: 'all', label: 'All', color: 'bg-muted' },
  { value: 'strength', label: 'STR', color: 'bg-red-500/30' },
  { value: 'agility', label: 'AGI', color: 'bg-green-500/30' },
  { value: 'intelligence', label: 'INT', color: 'bg-blue-500/30' },
  { value: 'universal', label: 'UNI', color: 'bg-purple-500/30' },
]

export function HeroGrid({ onSelectHero, disabledHeroes }: HeroGridProps) {
  const [search, setSearch] = useState('')
  const [attributeFilter, setAttributeFilter] = useState<HeroAttribute | 'all'>('all')

  const filteredHeroes = useMemo(() => {
    return heroes.filter((hero) => {
      const matchesSearch = hero.localizedName.toLowerCase().includes(search.toLowerCase()) ||
        hero.name.toLowerCase().includes(search.toLowerCase())
      const matchesAttribute = attributeFilter === 'all' || hero.attribute === attributeFilter
      return matchesSearch && matchesAttribute
    })
  }, [search, attributeFilter])

  return (
    <div className="flex flex-col gap-3">
      {/* Search and Filters */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search heroes... (e.g., Invo)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-secondary/50 border-border/50 focus:border-primary"
          />
        </div>
        
        <div className="flex gap-1">
          {attributeFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setAttributeFilter(filter.value)}
              className={cn(
                'px-3 py-1.5 text-xs font-medium rounded-md transition-all',
                attributeFilter === filter.value
                  ? 'bg-primary text-primary-foreground'
                  : `${filter.color} text-foreground/80 hover:text-foreground`
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Grid */}
      <div className="grid grid-cols-8 sm:grid-cols-10 md:grid-cols-12 lg:grid-cols-14 gap-1.5 max-h-[40vh] overflow-y-auto p-1">
        {filteredHeroes.map((hero) => {
          const isDisabled = disabledHeroes.includes(hero.id)
          return (
            <button
              key={hero.id}
              onClick={() => !isDisabled && onSelectHero(hero)}
              disabled={isDisabled}
              className={cn(
                'relative w-full aspect-[4/3] rounded overflow-hidden transition-all',
                'border border-border/30 hover:border-primary/60',
                'focus:outline-none focus:ring-2 focus:ring-primary',
                isDisabled && 'opacity-30 cursor-not-allowed grayscale'
              )}
              title={hero.localizedName}
            >
              <Image
                src={hero.img}
                alt={hero.localizedName}
                fill
                className="object-cover"
                unoptimized
              />
            </button>
          )
        })}
      </div>

      {filteredHeroes.length === 0 && (
        <div className="flex items-center justify-center py-8 text-muted-foreground">
          No heroes found matching &ldquo;{search}&rdquo;
        </div>
      )}
    </div>
  )
}
