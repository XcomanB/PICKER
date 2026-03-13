// Dota 2 Hero Data and Types

export type HeroAttribute = 'strength' | 'agility' | 'intelligence' | 'universal'

export interface Hero {
  id: number
  name: string
  localizedName: string
  attribute: HeroAttribute
  roles: string[]
  img: string
}

export interface HeroRecommendation {
  hero: Hero
  winProbability: number
  reason: string
  advantage: number
}

export interface ItemTiming {
  id: string
  name: string
  img: string
  targetTime: number // in minutes
  category: 'core' | 'situational' | 'luxury'
  gpm: number
  note?: string
}

export interface DamageDistribution {
  physical: number
  magical: number
  pure: number
}

// All 124 Dota 2 heroes with CDN images
export const heroes: Hero[] = [
  // Strength Heroes
  { id: 1, name: 'antimage', localizedName: 'Anti-Mage', attribute: 'agility', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/antimage.png' },
  { id: 2, name: 'axe', localizedName: 'Axe', attribute: 'strength', roles: ['Initiator', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/axe.png' },
  { id: 3, name: 'bane', localizedName: 'Bane', attribute: 'universal', roles: ['Support', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bane.png' },
  { id: 4, name: 'bloodseeker', localizedName: 'Bloodseeker', attribute: 'agility', roles: ['Carry', 'Jungler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bloodseeker.png' },
  { id: 5, name: 'crystal_maiden', localizedName: 'Crystal Maiden', attribute: 'intelligence', roles: ['Support', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/crystal_maiden.png' },
  { id: 6, name: 'drow_ranger', localizedName: 'Drow Ranger', attribute: 'agility', roles: ['Carry', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/drow_ranger.png' },
  { id: 7, name: 'earthshaker', localizedName: 'Earthshaker', attribute: 'strength', roles: ['Support', 'Initiator'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earthshaker.png' },
  { id: 8, name: 'juggernaut', localizedName: 'Juggernaut', attribute: 'agility', roles: ['Carry', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/juggernaut.png' },
  { id: 9, name: 'mirana', localizedName: 'Mirana', attribute: 'universal', roles: ['Carry', 'Support'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/mirana.png' },
  { id: 10, name: 'morphling', localizedName: 'Morphling', attribute: 'agility', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/morphling.png' },
  { id: 11, name: 'shadow_fiend', localizedName: 'Shadow Fiend', attribute: 'agility', roles: ['Carry', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nevermore.png' },
  { id: 12, name: 'phantom_lancer', localizedName: 'Phantom Lancer', attribute: 'agility', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/phantom_lancer.png' },
  { id: 13, name: 'puck', localizedName: 'Puck', attribute: 'intelligence', roles: ['Initiator', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/puck.png' },
  { id: 14, name: 'pudge', localizedName: 'Pudge', attribute: 'strength', roles: ['Disabler', 'Initiator'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pudge.png' },
  { id: 15, name: 'razor', localizedName: 'Razor', attribute: 'agility', roles: ['Carry', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/razor.png' },
  { id: 16, name: 'sand_king', localizedName: 'Sand King', attribute: 'strength', roles: ['Initiator', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/sand_king.png' },
  { id: 17, name: 'storm_spirit', localizedName: 'Storm Spirit', attribute: 'intelligence', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/storm_spirit.png' },
  { id: 18, name: 'sven', localizedName: 'Sven', attribute: 'strength', roles: ['Carry', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/sven.png' },
  { id: 19, name: 'tiny', localizedName: 'Tiny', attribute: 'strength', roles: ['Carry', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tiny.png' },
  { id: 20, name: 'vengeful_spirit', localizedName: 'Vengeful Spirit', attribute: 'universal', roles: ['Support', 'Initiator'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/vengefulspirit.png' },
  { id: 21, name: 'windranger', localizedName: 'Windranger', attribute: 'universal', roles: ['Carry', 'Support'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/windrunner.png' },
  { id: 22, name: 'zeus', localizedName: 'Zeus', attribute: 'intelligence', roles: ['Nuker', 'Carry'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/zuus.png' },
  { id: 23, name: 'kunkka', localizedName: 'Kunkka', attribute: 'strength', roles: ['Carry', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/kunkka.png' },
  { id: 25, name: 'lina', localizedName: 'Lina', attribute: 'intelligence', roles: ['Carry', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lina.png' },
  { id: 26, name: 'lion', localizedName: 'Lion', attribute: 'intelligence', roles: ['Support', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lion.png' },
  { id: 27, name: 'shadow_shaman', localizedName: 'Shadow Shaman', attribute: 'intelligence', roles: ['Support', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/shadow_shaman.png' },
  { id: 28, name: 'slardar', localizedName: 'Slardar', attribute: 'strength', roles: ['Carry', 'Initiator'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/slardar.png' },
  { id: 29, name: 'tidehunter', localizedName: 'Tidehunter', attribute: 'strength', roles: ['Initiator', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tidehunter.png' },
  { id: 30, name: 'witch_doctor', localizedName: 'Witch Doctor', attribute: 'intelligence', roles: ['Support', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/witch_doctor.png' },
  { id: 31, name: 'lich', localizedName: 'Lich', attribute: 'intelligence', roles: ['Support', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lich.png' },
  { id: 32, name: 'riki', localizedName: 'Riki', attribute: 'agility', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/riki.png' },
  { id: 33, name: 'enigma', localizedName: 'Enigma', attribute: 'universal', roles: ['Initiator', 'Jungler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/enigma.png' },
  { id: 34, name: 'tinker', localizedName: 'Tinker', attribute: 'intelligence', roles: ['Carry', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tinker.png' },
  { id: 35, name: 'sniper', localizedName: 'Sniper', attribute: 'agility', roles: ['Carry', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/sniper.png' },
  { id: 36, name: 'necrophos', localizedName: 'Necrophos', attribute: 'intelligence', roles: ['Carry', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/necrolyte.png' },
  { id: 37, name: 'warlock', localizedName: 'Warlock', attribute: 'intelligence', roles: ['Support', 'Initiator'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/warlock.png' },
  { id: 38, name: 'beastmaster', localizedName: 'Beastmaster', attribute: 'universal', roles: ['Initiator', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/beastmaster.png' },
  { id: 39, name: 'queen_of_pain', localizedName: 'Queen of Pain', attribute: 'intelligence', roles: ['Carry', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/queenofpain.png' },
  { id: 40, name: 'venomancer', localizedName: 'Venomancer', attribute: 'universal', roles: ['Support', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/venomancer.png' },
  { id: 41, name: 'faceless_void', localizedName: 'Faceless Void', attribute: 'agility', roles: ['Carry', 'Initiator'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/faceless_void.png' },
  { id: 42, name: 'wraith_king', localizedName: 'Wraith King', attribute: 'strength', roles: ['Carry', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/skeleton_king.png' },
  { id: 43, name: 'death_prophet', localizedName: 'Death Prophet', attribute: 'intelligence', roles: ['Carry', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/death_prophet.png' },
  { id: 44, name: 'phantom_assassin', localizedName: 'Phantom Assassin', attribute: 'agility', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/phantom_assassin.png' },
  { id: 45, name: 'pugna', localizedName: 'Pugna', attribute: 'intelligence', roles: ['Nuker', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pugna.png' },
  { id: 46, name: 'templar_assassin', localizedName: 'Templar Assassin', attribute: 'agility', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/templar_assassin.png' },
  { id: 47, name: 'viper', localizedName: 'Viper', attribute: 'agility', roles: ['Carry', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/viper.png' },
  { id: 48, name: 'luna', localizedName: 'Luna', attribute: 'agility', roles: ['Carry', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/luna.png' },
  { id: 49, name: 'dragon_knight', localizedName: 'Dragon Knight', attribute: 'strength', roles: ['Carry', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dragon_knight.png' },
  { id: 50, name: 'dazzle', localizedName: 'Dazzle', attribute: 'universal', roles: ['Support', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dazzle.png' },
  { id: 51, name: 'clockwerk', localizedName: 'Clockwerk', attribute: 'universal', roles: ['Initiator', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rattletrap.png' },
  { id: 52, name: 'leshrac', localizedName: 'Leshrac', attribute: 'intelligence', roles: ['Carry', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/leshrac.png' },
  { id: 53, name: 'furion', localizedName: "Nature's Prophet", attribute: 'intelligence', roles: ['Carry', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/furion.png' },
  { id: 54, name: 'lifestealer', localizedName: 'Lifestealer', attribute: 'strength', roles: ['Carry', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/life_stealer.png' },
  { id: 55, name: 'dark_seer', localizedName: 'Dark Seer', attribute: 'universal', roles: ['Initiator', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dark_seer.png' },
  { id: 56, name: 'clinkz', localizedName: 'Clinkz', attribute: 'agility', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/clinkz.png' },
  { id: 57, name: 'omniknight', localizedName: 'Omniknight', attribute: 'strength', roles: ['Support', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/omniknight.png' },
  { id: 58, name: 'enchantress', localizedName: 'Enchantress', attribute: 'intelligence', roles: ['Support', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/enchantress.png' },
  { id: 59, name: 'huskar', localizedName: 'Huskar', attribute: 'strength', roles: ['Carry', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/huskar.png' },
  { id: 60, name: 'night_stalker', localizedName: 'Night Stalker', attribute: 'strength', roles: ['Carry', 'Initiator'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/night_stalker.png' },
  { id: 61, name: 'broodmother', localizedName: 'Broodmother', attribute: 'universal', roles: ['Carry', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/broodmother.png' },
  { id: 62, name: 'bounty_hunter', localizedName: 'Bounty Hunter', attribute: 'agility', roles: ['Escape', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bounty_hunter.png' },
  { id: 63, name: 'weaver', localizedName: 'Weaver', attribute: 'agility', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/weaver.png' },
  { id: 64, name: 'jakiro', localizedName: 'Jakiro', attribute: 'intelligence', roles: ['Support', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/jakiro.png' },
  { id: 65, name: 'batrider', localizedName: 'Batrider', attribute: 'universal', roles: ['Initiator', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/batrider.png' },
  { id: 66, name: 'chen', localizedName: 'Chen', attribute: 'universal', roles: ['Support', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/chen.png' },
  { id: 67, name: 'spectre', localizedName: 'Spectre', attribute: 'agility', roles: ['Carry', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/spectre.png' },
  { id: 68, name: 'ancient_apparition', localizedName: 'Ancient Apparition', attribute: 'intelligence', roles: ['Support', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ancient_apparition.png' },
  { id: 69, name: 'doom', localizedName: 'Doom', attribute: 'strength', roles: ['Carry', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/doom_bringer.png' },
  { id: 70, name: 'ursa', localizedName: 'Ursa', attribute: 'agility', roles: ['Carry', 'Jungler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ursa.png' },
  { id: 71, name: 'spirit_breaker', localizedName: 'Spirit Breaker', attribute: 'strength', roles: ['Carry', 'Initiator'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/spirit_breaker.png' },
  { id: 72, name: 'gyrocopter', localizedName: 'Gyrocopter', attribute: 'agility', roles: ['Carry', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/gyrocopter.png' },
  { id: 73, name: 'alchemist', localizedName: 'Alchemist', attribute: 'strength', roles: ['Carry', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/alchemist.png' },
  { id: 74, name: 'invoker', localizedName: 'Invoker', attribute: 'universal', roles: ['Carry', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png' },
  { id: 75, name: 'silencer', localizedName: 'Silencer', attribute: 'intelligence', roles: ['Carry', 'Support'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/silencer.png' },
  { id: 76, name: 'outworld_destroyer', localizedName: 'Outworld Destroyer', attribute: 'universal', roles: ['Carry', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/obsidian_destroyer.png' },
  { id: 77, name: 'lycan', localizedName: 'Lycan', attribute: 'universal', roles: ['Carry', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lycan.png' },
  { id: 78, name: 'brewmaster', localizedName: 'Brewmaster', attribute: 'universal', roles: ['Carry', 'Initiator'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/brewmaster.png' },
  { id: 79, name: 'shadow_demon', localizedName: 'Shadow Demon', attribute: 'intelligence', roles: ['Support', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/shadow_demon.png' },
  { id: 80, name: 'lone_druid', localizedName: 'Lone Druid', attribute: 'universal', roles: ['Carry', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lone_druid.png' },
  { id: 81, name: 'chaos_knight', localizedName: 'Chaos Knight', attribute: 'strength', roles: ['Carry', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/chaos_knight.png' },
  { id: 82, name: 'meepo', localizedName: 'Meepo', attribute: 'agility', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/meepo.png' },
  { id: 83, name: 'treant_protector', localizedName: 'Treant Protector', attribute: 'strength', roles: ['Support', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/treant.png' },
  { id: 84, name: 'ogre_magi', localizedName: 'Ogre Magi', attribute: 'strength', roles: ['Support', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ogre_magi.png' },
  { id: 85, name: 'undying', localizedName: 'Undying', attribute: 'strength', roles: ['Support', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/undying.png' },
  { id: 86, name: 'rubick', localizedName: 'Rubick', attribute: 'intelligence', roles: ['Support', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rubick.png' },
  { id: 87, name: 'disruptor', localizedName: 'Disruptor', attribute: 'intelligence', roles: ['Support', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/disruptor.png' },
  { id: 88, name: 'nyx_assassin', localizedName: 'Nyx Assassin', attribute: 'agility', roles: ['Initiator', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nyx_assassin.png' },
  { id: 89, name: 'naga_siren', localizedName: 'Naga Siren', attribute: 'agility', roles: ['Carry', 'Support'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/naga_siren.png' },
  { id: 90, name: 'keeper_of_the_light', localizedName: 'Keeper of the Light', attribute: 'intelligence', roles: ['Support', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/keeper_of_the_light.png' },
  { id: 91, name: 'io', localizedName: 'Io', attribute: 'universal', roles: ['Support', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/wisp.png' },
  { id: 92, name: 'visage', localizedName: 'Visage', attribute: 'universal', roles: ['Support', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/visage.png' },
  { id: 93, name: 'slark', localizedName: 'Slark', attribute: 'agility', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/slark.png' },
  { id: 94, name: 'medusa', localizedName: 'Medusa', attribute: 'agility', roles: ['Carry', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/medusa.png' },
  { id: 95, name: 'troll_warlord', localizedName: 'Troll Warlord', attribute: 'agility', roles: ['Carry', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/troll_warlord.png' },
  { id: 96, name: 'centaur_warrunner', localizedName: 'Centaur Warrunner', attribute: 'strength', roles: ['Initiator', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/centaur.png' },
  { id: 97, name: 'magnus', localizedName: 'Magnus', attribute: 'strength', roles: ['Initiator', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/magnataur.png' },
  { id: 98, name: 'timbersaw', localizedName: 'Timbersaw', attribute: 'universal', roles: ['Carry', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/shredder.png' },
  { id: 99, name: 'bristleback', localizedName: 'Bristleback', attribute: 'strength', roles: ['Carry', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bristleback.png' },
  { id: 100, name: 'tusk', localizedName: 'Tusk', attribute: 'strength', roles: ['Initiator', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tusk.png' },
  { id: 101, name: 'skywrath_mage', localizedName: 'Skywrath Mage', attribute: 'intelligence', roles: ['Support', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/skywrath_mage.png' },
  { id: 102, name: 'abaddon', localizedName: 'Abaddon', attribute: 'universal', roles: ['Support', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/abaddon.png' },
  { id: 103, name: 'elder_titan', localizedName: 'Elder Titan', attribute: 'strength', roles: ['Initiator', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/elder_titan.png' },
  { id: 104, name: 'legion_commander', localizedName: 'Legion Commander', attribute: 'strength', roles: ['Carry', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/legion_commander.png' },
  { id: 105, name: 'techies', localizedName: 'Techies', attribute: 'universal', roles: ['Nuker', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/techies.png' },
  { id: 106, name: 'ember_spirit', localizedName: 'Ember Spirit', attribute: 'agility', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ember_spirit.png' },
  { id: 107, name: 'earth_spirit', localizedName: 'Earth Spirit', attribute: 'strength', roles: ['Initiator', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earth_spirit.png' },
  { id: 108, name: 'underlord', localizedName: 'Underlord', attribute: 'strength', roles: ['Durable', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/abyssal_underlord.png' },
  { id: 109, name: 'terrorblade', localizedName: 'Terrorblade', attribute: 'agility', roles: ['Carry', 'Pusher'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/terrorblade.png' },
  { id: 110, name: 'phoenix', localizedName: 'Phoenix', attribute: 'strength', roles: ['Support', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/phoenix.png' },
  { id: 111, name: 'oracle', localizedName: 'Oracle', attribute: 'intelligence', roles: ['Support', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/oracle.png' },
  { id: 112, name: 'winter_wyvern', localizedName: 'Winter Wyvern', attribute: 'universal', roles: ['Support', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/winter_wyvern.png' },
  { id: 113, name: 'arc_warden', localizedName: 'Arc Warden', attribute: 'agility', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/arc_warden.png' },
  { id: 114, name: 'monkey_king', localizedName: 'Monkey King', attribute: 'agility', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/monkey_king.png' },
  { id: 119, name: 'dark_willow', localizedName: 'Dark Willow', attribute: 'universal', roles: ['Support', 'Disabler'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dark_willow.png' },
  { id: 120, name: 'pangolier', localizedName: 'Pangolier', attribute: 'universal', roles: ['Carry', 'Initiator'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pangolier.png' },
  { id: 121, name: 'grimstroke', localizedName: 'Grimstroke', attribute: 'intelligence', roles: ['Support', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/grimstroke.png' },
  { id: 123, name: 'hoodwink', localizedName: 'Hoodwink', attribute: 'agility', roles: ['Support', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png' },
  { id: 126, name: 'void_spirit', localizedName: 'Void Spirit', attribute: 'universal', roles: ['Carry', 'Escape'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/void_spirit.png' },
  { id: 128, name: 'snapfire', localizedName: 'Snapfire', attribute: 'strength', roles: ['Support', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/snapfire.png' },
  { id: 129, name: 'mars', localizedName: 'Mars', attribute: 'strength', roles: ['Carry', 'Initiator'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/mars.png' },
  { id: 135, name: 'dawnbreaker', localizedName: 'Dawnbreaker', attribute: 'strength', roles: ['Carry', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dawnbreaker.png' },
  { id: 136, name: 'marci', localizedName: 'Marci', attribute: 'universal', roles: ['Carry', 'Support'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/marci.png' },
  { id: 137, name: 'primal_beast', localizedName: 'Primal Beast', attribute: 'strength', roles: ['Initiator', 'Durable'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/primal_beast.png' },
  { id: 138, name: 'muerta', localizedName: 'Muerta', attribute: 'intelligence', roles: ['Carry', 'Nuker'], img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/muerta.png' },
]

// Item data for timings
export const items: Record<string, { name: string; img: string; cost: number }> = {
  power_treads: { name: 'Power Treads', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/power_treads.png', cost: 1400 },
  phase_boots: { name: 'Phase Boots', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/phase_boots.png', cost: 1500 },
  battle_fury: { name: 'Battle Fury', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/bfury.png', cost: 4100 },
  manta_style: { name: 'Manta Style', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/manta.png', cost: 4600 },
  black_king_bar: { name: 'Black King Bar', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/black_king_bar.png', cost: 4050 },
  monkey_king_bar: { name: 'Monkey King Bar', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/monkey_king_bar.png', cost: 4975 },
  butterfly: { name: 'Butterfly', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/butterfly.png', cost: 4975 },
  satanic: { name: 'Satanic', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/satanic.png', cost: 5050 },
  skadi: { name: 'Eye of Skadi', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/skadi.png', cost: 5300 },
  abyssal_blade: { name: 'Abyssal Blade', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/abyssal_blade.png', cost: 6250 },
  daedalus: { name: 'Daedalus', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/greater_crit.png', cost: 5150 },
  heart: { name: 'Heart of Tarrasque', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/heart.png', cost: 5000 },
  diffusal: { name: 'Diffusal Blade', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/diffusal_blade.png', cost: 2500 },
  orchid: { name: 'Orchid Malevolence', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/orchid.png', cost: 3475 },
  bloodthorn: { name: 'Bloodthorn', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/bloodthorn.png', cost: 6625 },
  linkens: { name: "Linken's Sphere", img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/sphere.png', cost: 4600 },
  silver_edge: { name: 'Silver Edge', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/silver_edge.png', cost: 5450 },
  desolator: { name: 'Desolator', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/desolator.png', cost: 3500 },
  sange_yasha: { name: 'Sange and Yasha', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/sange_and_yasha.png', cost: 4100 },
  blink: { name: 'Blink Dagger', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/blink.png', cost: 2250 },
  radiance: { name: 'Radiance', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/radiance.png', cost: 4700 },
  assault: { name: 'Assault Cuirass', img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/assault.png', cost: 5125 },
  shivas: { name: "Shiva's Guard", img: 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/shivas_guard.png', cost: 4850 },
}

// Generate random recommendations based on enemy picks
export function generateRecommendations(allyPicks: (Hero | null)[], enemyPicks: (Hero | null)[]): HeroRecommendation[] {
  const availableHeroes = heroes.filter(
    (h) => !allyPicks.some((a) => a?.id === h.id) && !enemyPicks.some((e) => e?.id === h.id)
  )

  // Simulate AI recommendations
  const recommendations: HeroRecommendation[] = []
  const shuffled = availableHeroes.sort(() => Math.random() - 0.5)

  for (let i = 0; i < Math.min(5, shuffled.length); i++) {
    const hero = shuffled[i]
    const winProb = 48 + Math.random() * 10 // 48-58%
    const advantage = (Math.random() - 0.3) * 8 // -2.4 to +5.6

    const enemyHero = enemyPicks.find((e) => e !== null)
    const allyHero = allyPicks.find((a) => a !== null)

    let reason = ''
    if (advantage > 0 && enemyHero) {
      reason = `Counters ${enemyHero.localizedName} (+${advantage.toFixed(1)}% advantage)`
    } else if (allyHero) {
      reason = `High synergy with ${allyHero.localizedName}`
    } else {
      reason = 'Strong in current meta'
    }

    recommendations.push({
      hero,
      winProbability: winProb,
      reason,
      advantage,
    })
  }

  return recommendations.sort((a, b) => b.winProbability - a.winProbability)
}

// Generate item timings based on hero
export function generateItemTimings(hero: Hero): ItemTiming[] {
  const isCarry = hero.roles.includes('Carry')
  const isSupport = hero.roles.includes('Support')

  if (isCarry) {
    return [
      { id: 'power_treads', name: 'Power Treads', img: items.power_treads.img, targetTime: 6, category: 'core', gpm: 450 },
      { id: 'battle_fury', name: 'Battle Fury', img: items.battle_fury.img, targetTime: 14, category: 'core', gpm: 520 },
      { id: 'manta_style', name: 'Manta Style', img: items.manta_style.img, targetTime: 21, category: 'core', gpm: 580 },
      { id: 'black_king_bar', name: 'Black King Bar', img: items.black_king_bar.img, targetTime: 25, category: 'situational', gpm: 600, note: 'Required vs heavy magic damage' },
      { id: 'butterfly', name: 'Butterfly', img: items.butterfly.img, targetTime: 32, category: 'core', gpm: 650 },
      { id: 'monkey_king_bar', name: 'Monkey King Bar', img: items.monkey_king_bar.img, targetTime: 30, category: 'situational', gpm: 620, note: 'Enemy has evasion' },
      { id: 'satanic', name: 'Satanic', img: items.satanic.img, targetTime: 40, category: 'luxury', gpm: 700 },
      { id: 'abyssal_blade', name: 'Abyssal Blade', img: items.abyssal_blade.img, targetTime: 45, category: 'luxury', gpm: 720 },
    ]
  }

  return [
    { id: 'phase_boots', name: 'Phase Boots', img: items.phase_boots.img, targetTime: 8, category: 'core', gpm: 300 },
    { id: 'blink', name: 'Blink Dagger', img: items.blink.img, targetTime: 15, category: 'core', gpm: 350 },
    { id: 'black_king_bar', name: 'Black King Bar', img: items.black_king_bar.img, targetTime: 25, category: 'situational', gpm: 400, note: 'Required for teamfights' },
    { id: 'shivas', name: "Shiva's Guard", img: items.shivas.img, targetTime: 35, category: 'luxury', gpm: 450 },
  ]
}

// Calculate damage distribution from enemy team
export function calculateDamageDistribution(enemyPicks: (Hero | null)[]): DamageDistribution {
  let physical = 0
  let magical = 0
  let pure = 0

  enemyPicks.forEach((hero) => {
    if (!hero) return

    // Simplified calculation based on hero roles and attributes
    if (hero.attribute === 'agility' || hero.roles.includes('Carry')) {
      physical += 30
    }
    if (hero.attribute === 'intelligence' || hero.roles.includes('Nuker')) {
      magical += 35
    }
    if (hero.roles.includes('Support')) {
      magical += 15
    }
    if (hero.name === 'omniknight' || hero.name === 'enigma') {
      pure += 10
    }
  })

  const total = physical + magical + pure || 1
  return {
    physical: Math.round((physical / total) * 100),
    magical: Math.round((magical / total) * 100),
    pure: Math.round((pure / total) * 100),
  }
}

// Calculate power balance over time
export function calculatePowerBalance(allyPicks: (Hero | null)[], enemyPicks: (Hero | null)[]): { early: number; mid: number; late: number } {
  let allyEarly = 0, allyLate = 0
  let enemyEarly = 0, enemyLate = 0

  allyPicks.forEach((hero) => {
    if (!hero) return
    if (hero.roles.includes('Support') || hero.roles.includes('Nuker')) {
      allyEarly += 10
    }
    if (hero.roles.includes('Carry')) {
      allyLate += 15
    }
  })

  enemyPicks.forEach((hero) => {
    if (!hero) return
    if (hero.roles.includes('Support') || hero.roles.includes('Nuker')) {
      enemyEarly += 10
    }
    if (hero.roles.includes('Carry')) {
      enemyLate += 15
    }
  })

  return {
    early: 50 + (allyEarly - enemyEarly),
    mid: 50 + ((allyEarly + allyLate) / 2 - (enemyEarly + enemyLate) / 2),
    late: 50 + (allyLate - enemyLate),
  }
}
