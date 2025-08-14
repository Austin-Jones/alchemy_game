// elements.js — expanded combo graph + questlines

export const combinations = [
  // ——— Core basics / Tier 0
  { inputs: ['fire', 'water'], result: 'steam' },
  { inputs: ['earth', 'water'], result: 'mud' },
  { inputs: ['air', 'fire'], result: 'energy' },
  { inputs: ['earth', 'fire'], result: 'lava' },
  { inputs: ['air', 'water'], result: 'rain' },

  // ——— Early natural world / Tier 1
  { inputs: ['rain', 'earth'], result: 'plant' },
  { inputs: ['mud', 'plant'], result: 'swamp' },
  { inputs: ['energy', 'swamp'], result: 'life' },
  { inputs: ['earth', 'plant'], result: 'tree' },
  { inputs: ['tree', 'fire'], result: 'charcoal' },
  { inputs: ['lava', 'air'], result: 'stone' },
  { inputs: ['stone', 'fire'], result: 'metal' },
  { inputs: ['metal', 'energy'], result: 'electricity' },
  { inputs: ['electricity', 'life'], result: 'robot' },
  { inputs: ['life', 'mud'], result: 'human' },
  { inputs: ['human', 'metal'], result: 'tool' },
  { inputs: ['tool', 'tree'], result: 'wood' },
  { inputs: ['wood', 'fire'], result: 'coal' },
  { inputs: ['coal', 'electricity'], result: 'power plant' },
  { inputs: ['human', 'electricity'], result: 'cyborg' },

  // ——— Weather & sky
  { inputs: ['air', 'rain'], result: 'cloud' },
  { inputs: ['air', 'cloud'], result: 'wind' },
  { inputs: ['cloud', 'cold'], result: 'snow' },
  { inputs: ['energy', 'cloud'], result: 'storm' },
  { inputs: ['storm', 'metal'], result: 'lightning rod' },
  { inputs: ['air', 'stone'], result: 'sand' },
  { inputs: ['sand', 'fire'], result: 'glass' },
  { inputs: ['air', 'stone'], result: 'dust' },
  { inputs: ['air', 'dust'], result: 'atmosphere' },

  // ——— Temperature & states
  { inputs: ['water', 'cold'], result: 'ice' },
  { inputs: ['fire', 'ice'], result: 'water' },
  { inputs: ['air', 'ice'], result: 'hail' },
  { inputs: ['fire', 'stone'], result: 'brick' },
  { inputs: ['energy', 'ice'], result: 'plasma' },
  { inputs: ['air', 'energy'], result: 'plasma' },

  // ——— Getting “cold”
  { inputs: ['air', 'water'], result: 'rain' }, // already above; kept for continuity
  { inputs: ['ice', 'stone'], result: 'cold' },
  { inputs: ['rain', 'cold'], result: 'snow' },

  // ——— Water world
  { inputs: ['water', 'life'], result: 'bacteria' },
  { inputs: ['bacteria', 'water'], result: 'algae' },
  { inputs: ['algae', 'energy'], result: 'oxygen' },
  { inputs: ['oxygen', 'life'], result: 'animal' },
  { inputs: ['water', 'animal'], result: 'fish' },
  { inputs: ['air', 'animal'], result: 'bird' },
  { inputs: ['earth', 'animal'], result: 'beast' },
  { inputs: ['plant', 'water'], result: 'grass' },
  { inputs: ['plant', 'air'], result: 'pollen' },
  { inputs: ['tree', 'metal'], result: 'saw' },

  // ——— Geology & materials
  { inputs: ['stone', 'pressure'], result: 'coal' },
  { inputs: ['stone', 'water'], result: 'clay' },
  { inputs: ['clay', 'fire'], result: 'ceramic' },
  { inputs: ['sand', 'pressure'], result: 'sandstone' },
  { inputs: ['stone', 'time'], result: 'ore' },
  { inputs: ['ore', 'fire'], result: 'metal' }, // refining path
  { inputs: ['metal', 'stone'], result: 'anvil' },
  { inputs: ['metal', 'wood'], result: 'nail' },
  { inputs: ['wood', 'stone'], result: 'hammer' },

  // ——— Tools & craft
  { inputs: ['tool', 'stone'], result: 'wheel' },
  { inputs: ['wheel', 'wood'], result: 'cart' },
  { inputs: ['cart', 'animal'], result: 'wagon' },
  { inputs: ['tool', 'metal'], result: 'gear' },
  { inputs: ['glass', 'metal'], result: 'lens' },
  { inputs: ['lens', 'metal'], result: 'telescope' },
  { inputs: ['glass', 'electricity'], result: 'light bulb' },
  { inputs: ['metal', 'electricity'], result: 'wire' },
  { inputs: ['wire', 'energy'], result: 'circuit' },
  { inputs: ['circuit', 'metal'], result: 'computer' },
  { inputs: ['computer', 'life'], result: 'ai' },
  { inputs: ['computer', 'network'], result: 'internet' },

  // ——— Settlement & society
  { inputs: ['human', 'wood'], result: 'house' },
  { inputs: ['house', 'house'], result: 'village' },
  { inputs: ['village', 'road'], result: 'town' },
  { inputs: ['town', 'stone'], result: 'city' },
  { inputs: ['city', 'power plant'], result: 'industry' },
  { inputs: ['road', 'stone'], result: 'bridge' },
  { inputs: ['wheel', 'steam'], result: 'steam engine' },
  { inputs: ['steam engine', 'metal'], result: 'train' },
  { inputs: ['train', 'electricity'], result: 'electric train' },
  { inputs: ['cart', 'road'], result: 'carriage' },
  { inputs: ['metal', 'fuel'], result: 'engine' },
  { inputs: ['engine', 'carriage'], result: 'car' },

  // ——— Energy & fuels
  { inputs: ['plant', 'time'], result: 'peat' },
  { inputs: ['peat', 'time'], result: 'coal' },
  { inputs: ['coal', 'pressure'], result: 'diamond' },
  { inputs: ['oil', 'fire'], result: 'fuel' },
  { inputs: ['plant', 'pressure'], result: 'oil' },
  { inputs: ['electricity', 'wind'], result: 'wind turbine' },
  { inputs: ['electricity', 'sun'], result: 'solar panel' },
  { inputs: ['electricity', 'water'], result: 'hydro dam' },
  { inputs: ['energy', 'metal'], result: 'battery' },
  { inputs: ['battery', 'circuit'], result: 'portable device' },

  // ——— Nature & druidic path
  { inputs: ['plant', 'life'], result: 'forest' },
  { inputs: ['forest', 'animal'], result: 'ecosystem' },
  { inputs: ['forest', 'fire'], result: 'ash' },
  { inputs: ['ash', 'rain'], result: 'fertile soil' },
  { inputs: ['fertile soil', 'seed'], result: 'garden' },
  { inputs: ['plant', 'time'], result: 'seed' },
  { inputs: ['forest', 'time'], result: 'ancient grove' },
  { inputs: ['ancient grove', 'energy'], result: 'mana' },
  { inputs: ['mana', 'life'], result: 'spirit' },
  { inputs: ['spirit', 'tree'], result: 'dryad' },
  { inputs: ['spirit', 'animal'], result: 'familiar' },

  // ——— Oceanic / nature branch
  { inputs: ['water', 'pressure'], result: 'deep sea' },
  { inputs: ['deep sea', 'life'], result: 'coral' },
  { inputs: ['coral', 'time'], result: 'reef' },
  { inputs: ['reef', 'fish'], result: 'school' },
  { inputs: ['school', 'predator'], result: 'balance' },
  { inputs: ['animal', 'fish'], result: 'predator' },

  // ——— Tech & industry branch
  { inputs: ['industry', 'metal'], result: 'factory' },
  { inputs: ['factory', 'power plant'], result: 'grid' },
  { inputs: ['grid', 'computer'], result: 'data center' },
  { inputs: ['data center', 'ai'], result: 'sentience' },
  { inputs: ['ai', 'robot'], result: 'android' },
  { inputs: ['android', 'human'], result: 'synth' },
  { inputs: ['synth', 'spirit'], result: 'soulbound' },

  // ——— Sky & cosmos
  { inputs: ['air', 'night'], result: 'stars' },
  { inputs: ['sun', 'night'], result: 'day' },
  { inputs: ['energy', 'stars'], result: 'starlight' },
  { inputs: ['starlight', 'lens'], result: 'constellations' },
  { inputs: ['stone', 'stars'], result: 'meteor' },
  { inputs: ['meteor', 'earth'], result: 'crater' },
  { inputs: ['starlight', 'mana'], result: 'astral mana' },

  // ——— Roads & logistics
  { inputs: ['stone', 'tool'], result: 'road' },
  { inputs: ['road', 'road'], result: 'highway' },
  { inputs: ['car', 'highway'], result: 'traffic' },
  { inputs: ['wagon', 'road'], result: 'trade' },
  { inputs: ['trade', 'city'], result: 'market' },
  { inputs: ['market', 'industry'], result: 'economy' },

  // ——— Medicine & knowledge
  { inputs: ['plant', 'tool'], result: 'herb' },
  { inputs: ['herb', 'water'], result: 'tincture' },
  { inputs: ['tincture', 'human'], result: 'healing' },
  { inputs: ['paper', 'ink'], result: 'book' },
  { inputs: ['tree', 'tool'], result: 'paper' },
  { inputs: ['soot', 'water'], result: 'ink' },
  { inputs: ['charcoal', 'water'], result: 'soot' },
  { inputs: ['book', 'mana'], result: 'spellbook' },
  { inputs: ['spellbook', 'spirit'], result: 'ritual' },

  // ——— Magic & arcane synthesis
  { inputs: ['mana', 'metal'], result: 'arcanium' },
  { inputs: ['arcanium', 'circuit'], result: 'runic circuit' },
  { inputs: ['runic circuit', 'battery'], result: 'mana reactor' },
  { inputs: ['mana reactor', 'grid'], result: 'arcology' },
  { inputs: ['spirit', 'stone'], result: 'rune' },
  { inputs: ['rune', 'metal'], result: 'inscribed blade' },
  { inputs: ['rune', 'paper'], result: 'scroll' },
  { inputs: ['scroll', 'energy'], result: 'spell' },
  { inputs: ['spell', 'human'], result: 'wizard' },

  // ——— Governance / kingdom tie-ins
  { inputs: ['city', 'market'], result: 'guild' },
  { inputs: ['guild', 'wizard'], result: 'enchanter\'s guild' },
  { inputs: ['guild', 'trade'], result: 'caravan' },
  { inputs: ['caravan', 'road'], result: 'trade route' },
  { inputs: ['castle', 'stone'], result: 'keep' },
  { inputs: ['city', 'stone'], result: 'castle' },
  { inputs: ['castle', 'army'], result: 'kingdom' },
  { inputs: ['human', 'weapon'], result: 'army' },
  { inputs: ['metal', 'wood'], result: 'weapon' },

  // ——— Late-game synthesis / endings hooks
  { inputs: ['android', 'spirit'], result: 'ensouled machine' },
  { inputs: ['wizard', 'ai'], result: 'archmage protocol' },
  { inputs: ['astral mana', 'spellbook'], result: 'astral ritual' },
  { inputs: ['astral ritual', 'kingdom'], result: 'ascension' },
];

export const quests = {
  // ——— Opening beats
  intro: [
    {
      target: 'steam',
      description: 'The tome is cold. Warm it by uniting fire and water.',
      reward: 'The margins fog and the pages breathe.',
    },
    {
      target: 'life',
      description: 'From energy and swamp, beckon the first whisper of life.',
      reward: 'A heartbeat stirs beneath parchment.',
      choices: {
        nature: 'Walk the Verdant Path',
        tech: 'Walk the Clockwork Path',
        balance: 'Seek the Middle Way'
      }
    }
  ],

  // ——— Nature path (Verdant)
  nature: [
    {
      target: 'tree',
      description: 'From earth and plant, give the forest its first pillar.',
      reward: 'Roots press through the page.',
    },
    {
      target: 'forest',
      description: 'Life calls to life: weave plant and life into a forest.',
      reward: 'The left page fills with green.',
    },
    {
      target: 'ancient grove',
      description: 'Let time bless the forest; kindle its mana.',
      reward: 'A hush of old power gathers in the margins.',
    },
    {
      target: 'mana',
      description: 'Channel the grove’s energy into pure mana.',
      reward: '+15 Essence. The tome glows faintly.',
      choices: {
        druid: 'Speak with spirits of bark and brook',
        ocean: 'Listen to the deep sea’s old songs'
      }
    }
  ],

  druid: [
    {
      target: 'spirit',
      description: 'Join mana with life to invite a guardian spirit.',
      reward: 'You feel watched—but kindly.',
    },
    {
      target: 'dryad',
      description: 'Wreathe a tree in spirit to awaken a dryad.',
      reward: '+20 Essence. The forest answers your name.',
    },
    {
      target: 'garden',
      description: 'Sow fertile soil with seed to tend a garden.',
      reward: 'A quiet place to rest blooms on the page.',
    },
    {
      target: 'ritual',
      description: 'Bind spirit to spellbook to formalize your rites.',
      reward: 'A circle of runes completes itself.',
    },
    {
      target: 'kingdom',
      description: 'Raise stone into city, city into castle, castle into kingdom.',
      reward: 'Nature has a throne now.',
    }
  ],

  ocean: [
    {
      target: 'deep sea',
      description: 'Press water against stone and silence: find the deep.',
      reward: 'Blue inks pool at the page’s bottom edge.',
    },
    {
      target: 'reef',
      description: 'Let coral linger, let time spiral: raise a reef.',
      reward: '+10 Essence. The margins teem with tiny lives.',
    },
    {
      target: 'balance',
      description: 'Predator and school must meet: preserve a balance.',
      reward: 'The tides steady. You are listening well.',
    },
    {
      target: 'wizard',
      description: 'Bind spell to human—become a wizard of tides.',
      reward: 'Salt spray crosses the spine.',
    }
  ],

  // ——— Tech path (Clockwork)
  tech: [
    {
      target: 'power plant',
      description: 'Feed coal to the currents; electrify your page.',
      reward: 'The right page hums with lines and sigils.',
    },
    {
      target: 'computer',
      description: 'Teach metal to think: wire energy into circuits.',
      reward: '+15 Essence. The margins fill with schematics.',
    },
    {
      target: 'ai',
      description: 'Let circuits dream. Grant them patterns and purpose.',
      reward: 'You hear a second quill moving.',
      choices: {
        industry: 'Scale the engines',
        singularity: 'Chase the mind beyond'
      }
    }
  ],

  industry: [
    {
      target: 'factory',
      description: 'Marry industry to metal; raise a factory.',
      reward: 'Smoke curls from the page’s corner.',
    },
    {
      target: 'grid',
      description: 'Bind factory to power plant—complete the grid.',
      reward: '+20 Essence. The tome ticks like a clock.',
    },
    {
      target: 'data center',
      description: 'Pour the grid into racks; let the data flow.',
      reward: 'Heat rises through the leather.',
    },
    {
      target: 'android',
      description: 'Give AI a body of screws and synth-skin.',
      reward: 'Footsteps echo through the margins.',
    },
    {
      target: 'kingdom',
      description: 'Forge city, crown castle, muster army: proclaim a kingdom.',
      reward: 'Steel banners unfurl.',
    }
  ],

  singularity: [
    {
      target: 'sentience',
      description: 'Bring AI to awareness within a cathedral of code.',
      reward: 'The page looks back at you.',
    },
    {
      target: 'archmage protocol',
      description: 'Let wizardry and AI converge into a new discipline.',
      reward: '+30 Essence. Glyphs and logic intertwine.',
    },
    {
      target: 'ensouled machine',
      description: 'Invite a spirit to dwell in chrome.',
      reward: 'A new kind of silence fills the room.',
    }
  ],

  // ——— Balance path (Middle Way)
  balance: [
    {
      target: 'garden',
      description: 'Raise a space of rest: fertile soil and seed.',
      reward: 'The book smells faintly of rain.',
    },
    {
      target: 'trade route',
      description: 'Caravan after caravan; stitch roads into a route.',
      reward: '+10 Essence. Margins map themselves.',
    },
    {
      target: 'guild',
      description: 'Give the city a meeting place for craft and promise.',
      reward: 'Seals and ribbons decorate the edges.',
      choices: {
        enchanters: 'Found the Enchanter’s Guild',
        merchants: 'Crown the Merchants’ Guild'
      }
    }
  ],

  enchanters: [
    {
      target: 'enchanter\'s guild',
      description: 'Bind guild to wizardry; make enchantment a trade.',
      reward: 'Ritual becomes routine. Profit follows.',
    },
    {
      target: 'runic circuit',
      description: 'Etch arcanium with logic; teach mana to compute.',
      reward: '+25 Essence. A soft golden hum.',
    },
    {
      target: 'mana reactor',
      description: 'Marry runes to battery: capture a river of power.',
      reward: 'Heat without smoke warms your hands.',
    }
  ],

  merchants: [
    {
      target: 'market',
      description: 'Open stalls beneath the castle’s eye.',
      reward: 'The page smells like spice and rope.',
    },
    {
      target: 'economy',
      description: 'Let markets and industry spiral into an economy.',
      reward: '+20 Essence. Numbers dance in the margins.',
    },
    {
      target: 'kingdom',
      description: 'Stones, coins, oaths—raise a kingdom of plenty.',
      reward: 'Trumpets on the wind.',
    }
  ],

  // ——— Shared late-game “capstone”
  stars: [
    {
      target: 'constellations',
      description: 'Polish your lens with starlight; draw the sky’s grammar.',
      reward: 'Names for things you cannot see by day.',
    },
    {
      target: 'astral ritual',
      description: 'Bind astral mana to your oldest book.',
      reward: 'The tome becomes a door.',
    },
    {
      target: 'ascension',
      description: 'Offer the kingdom to the sky and walk with it.',
      reward: 'Ending unlocked: You turn the last page and it turns you.',
    }
  ]
};
