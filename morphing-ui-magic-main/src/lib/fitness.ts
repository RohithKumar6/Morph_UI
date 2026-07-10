// Fitness tracking - measures engagement and calculates fitness scores

export interface EngagementMetrics {
  clicks: number;
  ctaClicks: number;
  scrollDepth: number; // 0-100
  timeOnPage: number; // seconds
  interactions: number; // hovers, focuses, etc.
  conversions: number;
}

export interface FitnessWeights {
  clicks: number;
  ctaClicks: number;
  scrollDepth: number;
  timeOnPage: number;
  interactions: number;
  conversions: number;
}

const DEFAULT_WEIGHTS: FitnessWeights = {
  clicks: 1,
  ctaClicks: 10,
  scrollDepth: 0.5,
  timeOnPage: 0.1,
  interactions: 0.5,
  conversions: 50,
};

// Calculate fitness score from engagement metrics
export function calculateFitness(
  metrics: EngagementMetrics,
  weights: FitnessWeights = DEFAULT_WEIGHTS
): number {
  let score = 0;
  
  score += metrics.clicks * weights.clicks;
  score += metrics.ctaClicks * weights.ctaClicks;
  score += metrics.scrollDepth * weights.scrollDepth;
  score += Math.min(metrics.timeOnPage, 300) * weights.timeOnPage; // Cap at 5 minutes
  score += metrics.interactions * weights.interactions;
  score += metrics.conversions * weights.conversions;
  
  return Math.round(score * 100) / 100;
}

// Initialize empty metrics
export function createEmptyMetrics(): EngagementMetrics {
  return {
    clicks: 0,
    ctaClicks: 0,
    scrollDepth: 0,
    timeOnPage: 0,
    interactions: 0,
    conversions: 0,
  };
}

// Normalize fitness for display (0-100 scale)
export function normalizeFitness(fitness: number, maxFitness: number = 100): number {
  return Math.min(Math.round((fitness / maxFitness) * 100), 100);
}

// Get fitness grade
export function getFitnessGrade(normalizedFitness: number): {
  grade: string;
  color: string;
  label: string;
} {
  if (normalizedFitness >= 80) {
    return { grade: 'A', color: 'success', label: 'Thriving' };
  } else if (normalizedFitness >= 60) {
    return { grade: 'B', color: 'primary', label: 'Healthy' };
  } else if (normalizedFitness >= 40) {
    return { grade: 'C', color: 'warning', label: 'Adapting' };
  } else if (normalizedFitness >= 20) {
    return { grade: 'D', color: 'accent', label: 'Struggling' };
  } else {
    return { grade: 'F', color: 'destructive', label: 'Critical' };
  }
}
