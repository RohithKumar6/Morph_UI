import { UIGenome } from '@/lib/genome';
import { motion } from 'framer-motion';

interface EvolutionHistoryProps {
  history: UIGenome[];
  currentGenome: UIGenome;
  className?: string;
}

export function EvolutionHistory({ history, currentGenome, className = '' }: EvolutionHistoryProps) {
  // Get the last 8 generations for display
  const displayHistory = history.slice(-8);
  
  return (
    <div className={`bg-card/30 backdrop-blur-sm border border-border rounded-xl p-4 ${className}`}>
      <h3 className="text-sm font-semibold text-foreground mb-3">Evolution Timeline</h3>
      
      <div className="relative">
        {/* Connection line */}
        <div className="absolute left-3 top-3 bottom-3 w-0.5 bg-gradient-to-b from-primary via-accent to-muted" />
        
        {/* Timeline entries */}
        <div className="space-y-2">
          {displayHistory.map((genome, index) => {
            const isCurrent = genome.id === currentGenome.id;
            const isLatest = index === displayHistory.length - 1;
            const color = `hsl(${genome.traits.primaryHue}, ${genome.traits.saturation}%, ${genome.traits.brightness}%)`;
            
            return (
              <motion.div
                key={genome.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`relative pl-8 py-1 ${isCurrent ? 'opacity-100' : 'opacity-60'}`}
              >
                {/* Node */}
                <div
                  className={`absolute left-1.5 w-3 h-3 rounded-full border-2 ${
                    isLatest ? 'animate-alive' : ''
                  }`}
                  style={{
                    backgroundColor: isCurrent ? color : 'transparent',
                    borderColor: color,
                  }}
                />
                
                {/* Content */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-muted-foreground">
                      Gen {genome.generation}
                    </span>
                    <div
                      className="w-4 h-2 rounded-sm"
                      style={{ backgroundColor: color }}
                    />
                    <div
                      className="w-4 h-2 rounded-sm"
                      style={{ 
                        backgroundColor: `hsl(${genome.traits.accentHue}, ${genome.traits.saturation}%, ${genome.traits.brightness}%)` 
                      }}
                    />
                  </div>
                  <span className={`text-xs font-mono ${
                    genome.fitness > 0 ? 'text-success' : 'text-muted-foreground'
                  }`}>
                    {genome.fitness > 0 ? `+${genome.fitness.toFixed(1)}` : '—'}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
