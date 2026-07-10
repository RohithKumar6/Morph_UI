import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useEvolution } from '@/hooks/useEvolution';
import { EvolvedHero } from '@/components/EvolvedHero';
import { DNAHelix } from '@/components/DNAHelix';
import { FitnessDisplay } from '@/components/FitnessDisplay';
import { GenomeVisualizer } from '@/components/GenomeVisualizer';
import { EvolutionControls } from '@/components/EvolutionControls';
import { EvolutionHistory } from '@/components/EvolutionHistory';
import { OrganicBackground } from '@/components/OrganicBackground';
import { motion } from 'framer-motion';
import { Dna, Activity, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
const Index = () => {
  const {
    genome,
    metrics,
    isLocked,
    isEvolving,
    history,
    bestGenome,
    fitness,
    recordClick,
    recordCtaClick,
    recordInteraction,
    evolve,
    toggleLock,
    reset,
    loadBest
  } = useEvolution();

  // Track clicks on the page
  useEffect(() => {
    const handleClick = () => recordClick();
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [recordClick]);
  const handleCtaClick = () => {
    recordCtaClick();
    toast.success('Conversion recorded! Fitness boosted.', {
      icon: <Sparkles className="w-4 h-4 text-success" />
    });
  };
  const handleEvolve = () => {
    evolve();
    toast('Mutation triggered', {
      description: `Generation ${genome.generation + 1} emerging...`,
      icon: <Dna className="w-4 h-4 text-primary" />
    });
  };
  return <>
      <Helmet>
        <title>MorphUI - The Website That Evolves via Natural Selection</title>
        <meta name="description" content="Experience a living, self-optimizing digital organism. Watch UI elements mutate, compete, and evolve in real-time using genetic algorithms." />
      </Helmet>

      <div className="relative min-h-screen overflow-hidden">
        {/* Organic particle background */}
        <OrganicBackground genome={genome} />

        {/* Main content */}
        <main className="relative z-10">
          {/* Hero section - evolves based on genome */}
          <EvolvedHero genome={genome} isEvolving={isEvolving} onCtaClick={handleCtaClick} onInteraction={recordInteraction} />

          {/* Stats sidebar */}
          <motion.aside initial={{
          opacity: 0,
          x: 50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          delay: 0.5
        }} className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4 w-64">
            {/* DNA Helix visualization */}
            <div className="flex justify-center">
              <DNAHelix genome={genome} />
            </div>

            {/* Fitness display */}
            <FitnessDisplay metrics={metrics} />

            {/* Genome visualizer */}
            <GenomeVisualizer genome={genome} />
          </motion.aside>

          {/* Mobile stats toggle */}
          <motion.div initial={{
          opacity: 0,
          y: -20
        }} animate={{
          opacity: 1,
          y: 0
        }} className="fixed top-4 right-4 z-40 lg:hidden">
            <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm border border-border rounded-lg px-3 py-2">
              <Activity className="w-4 h-4 text-primary" />
              <span className="text-sm font-mono text-foreground">{fitness.toFixed(1)}</span>
              <span className="text-xs text-muted-foreground">fitness</span>
            </div>
          </motion.div>

          {/* Evolution history - left sidebar on large screens */}
          <motion.aside initial={{
          opacity: 0,
          x: -50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          delay: 0.6
        }} className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden xl:block w-56">
            <EvolutionHistory history={history} currentGenome={genome} />
          </motion.aside>

          {/* Info section */}
          <section className="relative z-10 py-24 px-6 shadow">
            <div className="container mx-auto max-w-4xl">
              <motion.div initial={{
              opacity: 0,
              y: 30
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} className="grid md:grid-cols-3 gap-8">
                {[{
                icon: Dna,
                title: 'Genetic Mutations',
                description: 'Every UI element carries genes: colors, layouts, typography, CTAs. Each generation introduces random mutations.'
              }, {
                icon: Activity,
                title: 'Fitness Tracking',
                description: 'Your engagement (clicks, scrolls, time) determines fitness scores. Strong designs survive.'
              }, {
                icon: Sparkles,
                title: 'Natural Selection',
                description: 'Weak designs are discarded. Strong traits breed into new generations. The fittest UI emerges.'
              }].map((item, i) => <motion.div key={item.title} initial={{
                opacity: 0,
                y: 20
              }} whileInView={{
                opacity: 1,
                y: 0
              }} viewport={{
                once: true
              }} transition={{
                delay: i * 0.1
              }} className="bg-card/30 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary/50 transition-colors" onMouseEnter={recordInteraction}>
                    <item.icon className="w-8 h-8 mb-4" style={{
                  color: `hsl(${genome.traits.primaryHue}, ${genome.traits.saturation}%, ${genome.traits.brightness}%)`
                }} />
                    <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </motion.div>)}
              </motion.div>
            </div>
          </section>

          {/* Lock status indicator */}
          {isLocked && <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} className="fixed top-4 left-4 z-50 flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/50 rounded-lg px-4 py-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-alive" />
              <span className="text-sm text-primary font-medium">Interface Locked</span>
            </motion.div>}
        </main>

        {/* Evolution controls - fixed bottom bar */}
        <EvolutionControls isLocked={isLocked} isEvolving={isEvolving} hasHistory={!!bestGenome && bestGenome.fitness > 0} onToggleLock={toggleLock} onEvolve={handleEvolve} onReset={reset} onLoadBest={loadBest} />
      </div>
    </>;
};
export default Index;