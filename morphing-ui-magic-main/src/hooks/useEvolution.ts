import { useState, useCallback, useEffect, useRef } from 'react';
import { UIGenome, generateRandomGenome, mutateGenome } from '@/lib/genome';
import { EngagementMetrics, createEmptyMetrics, calculateFitness } from '@/lib/fitness';

interface EvolutionState {
  currentGenome: UIGenome;
  metrics: EngagementMetrics;
  isLocked: boolean;
  isEvolving: boolean;
  history: UIGenome[];
  bestGenome: UIGenome | null;
}

export function useEvolution() {
  const [state, setState] = useState<EvolutionState>(() => {
    const initial = generateRandomGenome();
    return {
      currentGenome: initial,
      metrics: createEmptyMetrics(),
      isLocked: false,
      isEvolving: false,
      history: [initial],
      bestGenome: initial,
    };
  });

  const startTimeRef = useRef(Date.now());
  const maxScrollRef = useRef(0);

  // Track time on page
  useEffect(() => {
    const interval = setInterval(() => {
      if (!state.isLocked) {
        setState(prev => ({
          ...prev,
          metrics: {
            ...prev.metrics,
            timeOnPage: Math.floor((Date.now() - startTimeRef.current) / 1000),
          },
        }));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [state.isLocked]);

  // Track scroll depth
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollDepth = scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;
      
      if (scrollDepth > maxScrollRef.current) {
        maxScrollRef.current = scrollDepth;
        setState(prev => ({
          ...prev,
          metrics: {
            ...prev.metrics,
            scrollDepth: Math.round(maxScrollRef.current),
          },
        }));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Record a click
  const recordClick = useCallback(() => {
    setState(prev => ({
      ...prev,
      metrics: {
        ...prev.metrics,
        clicks: prev.metrics.clicks + 1,
      },
    }));
  }, []);

  // Record a CTA click
  const recordCtaClick = useCallback(() => {
    setState(prev => ({
      ...prev,
      metrics: {
        ...prev.metrics,
        ctaClicks: prev.metrics.ctaClicks + 1,
        conversions: prev.metrics.conversions + 1,
      },
    }));
  }, []);

  // Record an interaction (hover, focus, etc.)
  const recordInteraction = useCallback(() => {
    setState(prev => ({
      ...prev,
      metrics: {
        ...prev.metrics,
        interactions: prev.metrics.interactions + 1,
      },
    }));
  }, []);

  // Evolve to next generation
  const evolve = useCallback(() => {
    if (state.isLocked) return;

    setState(prev => {
      // Calculate fitness for current genome
      const currentFitness = calculateFitness(prev.metrics);
      const updatedGenome = { ...prev.currentGenome, fitness: currentFitness };
      
      // Update best genome if current is better
      const newBest = !prev.bestGenome || currentFitness > prev.bestGenome.fitness
        ? updatedGenome
        : prev.bestGenome;
      
      // Mutate to create new genome
      const newGenome = mutateGenome(updatedGenome, 0.4);
      
      // Reset metrics and scroll tracking
      startTimeRef.current = Date.now();
      maxScrollRef.current = 0;
      
      return {
        ...prev,
        currentGenome: newGenome,
        metrics: createEmptyMetrics(),
        isEvolving: true,
        history: [...prev.history.slice(-9), updatedGenome], // Keep last 10
        bestGenome: newBest,
      };
    });

    // Animation flag reset
    setTimeout(() => {
      setState(prev => ({ ...prev, isEvolving: false }));
    }, 1000);
  }, [state.isLocked]);

  // Toggle lock
  const toggleLock = useCallback(() => {
    setState(prev => ({ ...prev, isLocked: !prev.isLocked }));
  }, []);

  // Reset to random genome
  const reset = useCallback(() => {
    const newGenome = generateRandomGenome();
    startTimeRef.current = Date.now();
    maxScrollRef.current = 0;
    
    setState({
      currentGenome: newGenome,
      metrics: createEmptyMetrics(),
      isLocked: false,
      isEvolving: false,
      history: [newGenome],
      bestGenome: newGenome,
    });
  }, []);

  // Load best genome
  const loadBest = useCallback(() => {
    if (!state.bestGenome) return;
    
    startTimeRef.current = Date.now();
    maxScrollRef.current = 0;
    
    setState(prev => ({
      ...prev,
      currentGenome: { ...prev.bestGenome!, fitness: 0 },
      metrics: createEmptyMetrics(),
    }));
  }, [state.bestGenome]);

  return {
    genome: state.currentGenome,
    metrics: state.metrics,
    isLocked: state.isLocked,
    isEvolving: state.isEvolving,
    history: state.history,
    bestGenome: state.bestGenome,
    fitness: calculateFitness(state.metrics),
    recordClick,
    recordCtaClick,
    recordInteraction,
    evolve,
    toggleLock,
    reset,
    loadBest,
  };
}
