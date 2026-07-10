import { UIGenome } from '@/lib/genome';
import { motion, AnimatePresence } from 'framer-motion';

interface GenomeVisualizerProps {
  genome: UIGenome;
  className?: string;
}

export function GenomeVisualizer({ genome, className = '' }: GenomeVisualizerProps) {
  const { traits } = genome;

  const traitGroups = [
    {
      label: 'Colors',
      traits: [
        { name: 'Primary', value: `${traits.primaryHue}°`, color: `hsl(${traits.primaryHue}, ${traits.saturation}%, ${traits.brightness}%)` },
        { name: 'Accent', value: `${traits.accentHue}°`, color: `hsl(${traits.accentHue}, ${traits.saturation}%, ${traits.brightness}%)` },
        { name: 'Sat', value: `${traits.saturation}%` },
      ],
    },
    {
      label: 'Layout',
      traits: [
        { name: 'Variant', value: traits.layoutVariant },
        { name: 'Hero', value: traits.heroSize },
        { name: 'Spacing', value: traits.spacing },
      ],
    },
    {
      label: 'Headline',
      traits: [
        { name: 'Font', value: traits.headlineFont },
        { name: 'Weight', value: traits.headlineWeight },
        { name: 'Size', value: traits.headlineSize },
        { name: 'Spacing', value: traits.headlineLetterSpacing },
        { name: 'Transform', value: traits.headlineTransform },
      ],
    },
    {
      label: 'Subheadline',
      traits: [
        { name: 'Font', value: traits.subheadlineFont },
        { name: 'Weight', value: traits.subheadlineWeight },
        { name: 'Size', value: traits.subheadlineSize },
      ],
    },
    {
      label: 'CTA',
      traits: [
        { name: 'Style', value: traits.ctaStyle },
        { name: 'Font', value: traits.ctaFont },
        { name: 'Transform', value: traits.ctaTransform },
      ],
    },
  ];

  return (
    <div className={`bg-card/30 backdrop-blur-sm border border-border rounded-xl p-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">Genome</h3>
        <span className="text-xs font-mono text-muted-foreground">
          ID: {genome.id.slice(0, 8)}
        </span>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {traitGroups.map((group) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-1"
            >
              <div className="text-xs font-medium text-primary">{group.label}</div>
              <div className="flex flex-wrap gap-1">
                {group.traits.map((trait) => (
                  <motion.div
                    key={trait.name}
                    layout
                    className="flex items-center gap-1 bg-muted/50 rounded px-2 py-0.5"
                  >
                    {trait.color && (
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: trait.color }}
                      />
                    )}
                    <span className="text-[10px] text-muted-foreground">{trait.name}:</span>
                    <span className="text-[10px] font-mono text-foreground">{trait.value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Parent lineage */}
      {genome.parentIds.length > 0 && (
        <div className="mt-4 pt-3 border-t border-border">
          <div className="text-[10px] text-muted-foreground">
            Parents: {genome.parentIds.map(id => id.slice(0, 6)).join(', ')}
          </div>
        </div>
      )}
    </div>
  );
}
