// UI Genome - Defines the genetic traits of the interface

export type FontFamily = 'syne' | 'space-mono' | 'inter' | 'playfair' | 'bebas' | 'montserrat';
export type FontWeight = 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold';
export type LetterSpacing = 'tighter' | 'tight' | 'normal' | 'wide' | 'wider';
export type TextTransform = 'none' | 'uppercase' | 'lowercase' | 'capitalize';
export type LineHeight = 'tight' | 'snug' | 'normal' | 'relaxed';

export interface UIGenome {
  id: string;
  generation: number;
  fitness: number;
  traits: {
    // Color genes
    primaryHue: number; // 0-360
    accentHue: number; // 0-360
    saturation: number; // 50-100
    brightness: number; // 40-60
    
    // Layout genes
    layoutVariant: 'centered' | 'left-aligned' | 'split' | 'asymmetric';
    heroSize: 'compact' | 'medium' | 'large';
    spacing: 'tight' | 'normal' | 'relaxed';
    
    // Typography genes - EXPANDED
    headlineFont: FontFamily;
    headlineWeight: FontWeight;
    headlineSize: 'medium' | 'large' | 'massive';
    headlineLetterSpacing: LetterSpacing;
    headlineTransform: TextTransform;
    headlineLineHeight: LineHeight;
    
    subheadlineFont: FontFamily;
    subheadlineWeight: FontWeight;
    subheadlineSize: 'small' | 'medium' | 'large';
    subheadlineLetterSpacing: LetterSpacing;
    
    bodyFont: FontFamily;
    
    // CTA genes
    ctaStyle: 'solid' | 'gradient' | 'outline' | 'glow';
    ctaSize: 'small' | 'medium' | 'large';
    ctaPosition: 'left' | 'center' | 'right';
    ctaFont: FontFamily;
    ctaWeight: FontWeight;
    ctaTransform: TextTransform;
    
    // Content genes
    headlineIndex: number;
    subheadlineIndex: number;
    ctaTextIndex: number;
  };
  createdAt: number;
  parentIds: string[];
}

export const HEADLINES = [
  "The Future of Interface Design",
  "Websites That Think For Themselves",
  "Evolution in Real Time",
  "Watch Your UI Adapt & Thrive",
  "Natural Selection for Digital Experiences",
  "The Living, Breathing Website",
  "Design That Evolves With You",
  "Survival of the Fittest UI",
];

export const SUBHEADLINES = [
  "Genetic algorithms meet web design. Every interaction shapes the next generation.",
  "Your engagement drives evolution. The best designs survive and multiply.",
  "A self-optimizing digital organism that learns from every click.",
  "Watch mutations unfold in real-time as the UI adapts to maximize conversion.",
  "Like nature, but faster. UI elements compete, breed, and evolve.",
  "Each generation is smarter than the last. The weak die, the strong thrive.",
];

export const CTA_TEXTS = [
  "Begin Evolution",
  "Start the Experiment",
  "Evolve Now",
  "Initiate Mutation",
  "Enter the Simulation",
  "Unlock Adaptation",
  "Launch Genesis",
];

// Font options for evolution
export const FONT_FAMILIES: FontFamily[] = ['syne', 'space-mono', 'inter', 'playfair', 'bebas', 'montserrat'];
export const FONT_WEIGHTS: FontWeight[] = ['normal', 'medium', 'semibold', 'bold', 'extrabold'];
export const LETTER_SPACINGS: LetterSpacing[] = ['tighter', 'tight', 'normal', 'wide', 'wider'];
export const TEXT_TRANSFORMS: TextTransform[] = ['none', 'uppercase', 'lowercase', 'capitalize'];
export const LINE_HEIGHTS: LineHeight[] = ['tight', 'snug', 'normal', 'relaxed'];

// Generate a random genome
export function generateRandomGenome(generation: number = 0, parentIds: string[] = []): UIGenome {
  return {
    id: crypto.randomUUID(),
    generation,
    fitness: 0,
    traits: {
      primaryHue: Math.floor(Math.random() * 60) + 160, // Cyan-ish range (160-220)
      accentHue: Math.floor(Math.random() * 60) + 280, // Magenta-ish range (280-340)
      saturation: Math.floor(Math.random() * 50) + 50,
      brightness: Math.floor(Math.random() * 20) + 40,
      
      layoutVariant: randomChoice(['centered', 'left-aligned', 'split', 'asymmetric']),
      heroSize: randomChoice(['compact', 'medium', 'large']),
      spacing: randomChoice(['tight', 'normal', 'relaxed']),
      
      // Headline typography
      headlineFont: randomChoice(FONT_FAMILIES),
      headlineWeight: randomChoice(FONT_WEIGHTS),
      headlineSize: randomChoice(['medium', 'large', 'massive']),
      headlineLetterSpacing: randomChoice(LETTER_SPACINGS),
      headlineTransform: randomChoice(TEXT_TRANSFORMS),
      headlineLineHeight: randomChoice(LINE_HEIGHTS),
      
      // Subheadline typography
      subheadlineFont: randomChoice(FONT_FAMILIES),
      subheadlineWeight: randomChoice(['normal', 'medium', 'semibold']),
      subheadlineSize: randomChoice(['small', 'medium', 'large']),
      subheadlineLetterSpacing: randomChoice(LETTER_SPACINGS),
      
      // Body typography
      bodyFont: randomChoice(['syne', 'inter', 'montserrat']),
      
      // CTA
      ctaStyle: randomChoice(['solid', 'gradient', 'outline', 'glow']),
      ctaSize: randomChoice(['small', 'medium', 'large']),
      ctaPosition: randomChoice(['left', 'center', 'right']),
      ctaFont: randomChoice(FONT_FAMILIES),
      ctaWeight: randomChoice(['medium', 'semibold', 'bold']),
      ctaTransform: randomChoice(TEXT_TRANSFORMS),
      
      headlineIndex: Math.floor(Math.random() * HEADLINES.length),
      subheadlineIndex: Math.floor(Math.random() * SUBHEADLINES.length),
      ctaTextIndex: Math.floor(Math.random() * CTA_TEXTS.length),
    },
    createdAt: Date.now(),
    parentIds,
  };
}

// Mutate a genome
export function mutateGenome(genome: UIGenome, mutationRate: number = 0.3): UIGenome {
  const newTraits = { ...genome.traits };
  
  // Mutate color genes
  if (Math.random() < mutationRate) {
    newTraits.primaryHue = clamp(newTraits.primaryHue + randomDelta(30), 0, 360);
  }
  if (Math.random() < mutationRate) {
    newTraits.accentHue = clamp(newTraits.accentHue + randomDelta(30), 0, 360);
  }
  if (Math.random() < mutationRate) {
    newTraits.saturation = clamp(newTraits.saturation + randomDelta(20), 50, 100);
  }
  if (Math.random() < mutationRate) {
    newTraits.brightness = clamp(newTraits.brightness + randomDelta(15), 40, 60);
  }
  
  // Mutate layout genes
  if (Math.random() < mutationRate * 0.5) {
    newTraits.layoutVariant = randomChoice(['centered', 'left-aligned', 'split', 'asymmetric']);
  }
  if (Math.random() < mutationRate * 0.5) {
    newTraits.heroSize = randomChoice(['compact', 'medium', 'large']);
  }
  if (Math.random() < mutationRate * 0.5) {
    newTraits.spacing = randomChoice(['tight', 'normal', 'relaxed']);
  }
  
  // Mutate headline typography genes
  if (Math.random() < mutationRate * 0.5) {
    newTraits.headlineFont = randomChoice(FONT_FAMILIES);
  }
  if (Math.random() < mutationRate * 0.5) {
    newTraits.headlineWeight = randomChoice(FONT_WEIGHTS);
  }
  if (Math.random() < mutationRate * 0.5) {
    newTraits.headlineSize = randomChoice(['medium', 'large', 'massive']);
  }
  if (Math.random() < mutationRate * 0.5) {
    newTraits.headlineLetterSpacing = randomChoice(LETTER_SPACINGS);
  }
  if (Math.random() < mutationRate * 0.5) {
    newTraits.headlineTransform = randomChoice(TEXT_TRANSFORMS);
  }
  if (Math.random() < mutationRate * 0.5) {
    newTraits.headlineLineHeight = randomChoice(LINE_HEIGHTS);
  }
  
  // Mutate subheadline typography genes
  if (Math.random() < mutationRate * 0.4) {
    newTraits.subheadlineFont = randomChoice(FONT_FAMILIES);
  }
  if (Math.random() < mutationRate * 0.4) {
    newTraits.subheadlineWeight = randomChoice(['normal', 'medium', 'semibold']);
  }
  if (Math.random() < mutationRate * 0.4) {
    newTraits.subheadlineSize = randomChoice(['small', 'medium', 'large']);
  }
  if (Math.random() < mutationRate * 0.4) {
    newTraits.subheadlineLetterSpacing = randomChoice(LETTER_SPACINGS);
  }
  
  // Mutate body typography
  if (Math.random() < mutationRate * 0.3) {
    newTraits.bodyFont = randomChoice(['syne', 'inter', 'montserrat']);
  }
  
  // Mutate CTA genes
  if (Math.random() < mutationRate * 0.5) {
    newTraits.ctaStyle = randomChoice(['solid', 'gradient', 'outline', 'glow']);
  }
  if (Math.random() < mutationRate * 0.5) {
    newTraits.ctaSize = randomChoice(['small', 'medium', 'large']);
  }
  if (Math.random() < mutationRate * 0.5) {
    newTraits.ctaPosition = randomChoice(['left', 'center', 'right']);
  }
  if (Math.random() < mutationRate * 0.4) {
    newTraits.ctaFont = randomChoice(FONT_FAMILIES);
  }
  if (Math.random() < mutationRate * 0.4) {
    newTraits.ctaWeight = randomChoice(['medium', 'semibold', 'bold']);
  }
  if (Math.random() < mutationRate * 0.4) {
    newTraits.ctaTransform = randomChoice(TEXT_TRANSFORMS);
  }
  
  // Mutate content genes
  if (Math.random() < mutationRate * 0.3) {
    newTraits.headlineIndex = Math.floor(Math.random() * HEADLINES.length);
  }
  if (Math.random() < mutationRate * 0.3) {
    newTraits.subheadlineIndex = Math.floor(Math.random() * SUBHEADLINES.length);
  }
  if (Math.random() < mutationRate * 0.3) {
    newTraits.ctaTextIndex = Math.floor(Math.random() * CTA_TEXTS.length);
  }
  
  return {
    ...genome,
    id: crypto.randomUUID(),
    generation: genome.generation + 1,
    fitness: 0,
    traits: newTraits,
    createdAt: Date.now(),
    parentIds: [genome.id],
  };
}

// Crossover two genomes
export function crossoverGenomes(parent1: UIGenome, parent2: UIGenome): UIGenome {
  const newTraits = { ...parent1.traits };
  
  // Randomly pick traits from each parent
  if (Math.random() < 0.5) newTraits.primaryHue = parent2.traits.primaryHue;
  if (Math.random() < 0.5) newTraits.accentHue = parent2.traits.accentHue;
  if (Math.random() < 0.5) newTraits.saturation = parent2.traits.saturation;
  if (Math.random() < 0.5) newTraits.brightness = parent2.traits.brightness;
  if (Math.random() < 0.5) newTraits.layoutVariant = parent2.traits.layoutVariant;
  if (Math.random() < 0.5) newTraits.heroSize = parent2.traits.heroSize;
  if (Math.random() < 0.5) newTraits.spacing = parent2.traits.spacing;
  
  // Headline typography crossover
  if (Math.random() < 0.5) newTraits.headlineFont = parent2.traits.headlineFont;
  if (Math.random() < 0.5) newTraits.headlineWeight = parent2.traits.headlineWeight;
  if (Math.random() < 0.5) newTraits.headlineSize = parent2.traits.headlineSize;
  if (Math.random() < 0.5) newTraits.headlineLetterSpacing = parent2.traits.headlineLetterSpacing;
  if (Math.random() < 0.5) newTraits.headlineTransform = parent2.traits.headlineTransform;
  if (Math.random() < 0.5) newTraits.headlineLineHeight = parent2.traits.headlineLineHeight;
  
  // Subheadline typography crossover
  if (Math.random() < 0.5) newTraits.subheadlineFont = parent2.traits.subheadlineFont;
  if (Math.random() < 0.5) newTraits.subheadlineWeight = parent2.traits.subheadlineWeight;
  if (Math.random() < 0.5) newTraits.subheadlineSize = parent2.traits.subheadlineSize;
  if (Math.random() < 0.5) newTraits.subheadlineLetterSpacing = parent2.traits.subheadlineLetterSpacing;
  
  // Body typography crossover
  if (Math.random() < 0.5) newTraits.bodyFont = parent2.traits.bodyFont;
  
  // CTA crossover
  if (Math.random() < 0.5) newTraits.ctaStyle = parent2.traits.ctaStyle;
  if (Math.random() < 0.5) newTraits.ctaSize = parent2.traits.ctaSize;
  if (Math.random() < 0.5) newTraits.ctaPosition = parent2.traits.ctaPosition;
  if (Math.random() < 0.5) newTraits.ctaFont = parent2.traits.ctaFont;
  if (Math.random() < 0.5) newTraits.ctaWeight = parent2.traits.ctaWeight;
  if (Math.random() < 0.5) newTraits.ctaTransform = parent2.traits.ctaTransform;
  
  // Content crossover
  if (Math.random() < 0.5) newTraits.headlineIndex = parent2.traits.headlineIndex;
  if (Math.random() < 0.5) newTraits.subheadlineIndex = parent2.traits.subheadlineIndex;
  if (Math.random() < 0.5) newTraits.ctaTextIndex = parent2.traits.ctaTextIndex;
  
  return {
    id: crypto.randomUUID(),
    generation: Math.max(parent1.generation, parent2.generation) + 1,
    fitness: 0,
    traits: newTraits,
    createdAt: Date.now(),
    parentIds: [parent1.id, parent2.id],
  };
}

// Helper functions
function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDelta(range: number): number {
  return (Math.random() - 0.5) * 2 * range;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
