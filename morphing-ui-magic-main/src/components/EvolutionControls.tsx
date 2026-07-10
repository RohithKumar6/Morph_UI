import { Button } from '@/components/ui/button';
import { Lock, Unlock, RefreshCw, Dna, Trophy, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface EvolutionControlsProps {
  isLocked: boolean;
  isEvolving: boolean;
  hasHistory: boolean;
  onToggleLock: () => void;
  onEvolve: () => void;
  onReset: () => void;
  onLoadBest: () => void;
}

export function EvolutionControls({
  isLocked,
  isEvolving,
  hasHistory,
  onToggleLock,
  onEvolve,
  onReset,
  onLoadBest,
}: EvolutionControlsProps) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring', damping: 20 }}
        className="flex items-center gap-3 bg-card/80 backdrop-blur-lg border border-border rounded-2xl p-3 shadow-2xl"
      >
        {/* Lock/Unlock */}
        <Button
          variant={isLocked ? 'default' : 'outline'}
          size="lg"
          onClick={onToggleLock}
          className="relative"
        >
          {isLocked ? (
            <>
              <Lock className="w-4 h-4 mr-2" />
              Locked
            </>
          ) : (
            <>
              <Unlock className="w-4 h-4 mr-2" />
              Unlocked
            </>
          )}
          {isLocked && (
            <motion.div
              className="absolute inset-0 rounded-lg border-2 border-primary"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </Button>

        {/* Evolve */}
        <Button
          variant="glow"
          size="lg"
          onClick={onEvolve}
          disabled={isLocked || isEvolving}
          className="min-w-[140px]"
        >
          {isEvolving ? (
            <>
              <Sparkles className="w-4 h-4 mr-2 animate-spin" />
              Mutating...
            </>
          ) : (
            <>
              <Dna className="w-4 h-4 mr-2" />
              Evolve
            </>
          )}
        </Button>

        {/* Load Best */}
        <Button
          variant="gradient"
          size="lg"
          onClick={onLoadBest}
          disabled={!hasHistory}
        >
          <Trophy className="w-4 h-4 mr-2" />
          Best
        </Button>

        {/* Reset */}
        <Button
          variant="organic"
          size="icon"
          onClick={onReset}
          className="h-12 w-12"
        >
          <RefreshCw className="w-5 h-5" />
        </Button>
      </motion.div>
    </div>
  );
}
