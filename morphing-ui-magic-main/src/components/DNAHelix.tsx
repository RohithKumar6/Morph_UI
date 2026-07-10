import { UIGenome } from '@/lib/genome';
import { motion } from 'framer-motion';

interface DNAHelixProps {
  genome: UIGenome;
  className?: string;
}

export function DNAHelix({ genome, className = '' }: DNAHelixProps) {
  const { traits } = genome;
  
  // Generate helix points based on genome
  const helixPoints = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    angle: (i / 12) * Math.PI * 4,
    color1: `hsl(${traits.primaryHue}, ${traits.saturation}%, ${traits.brightness}%)`,
    color2: `hsl(${traits.accentHue}, ${traits.saturation}%, ${traits.brightness}%)`,
  }));

  return (
    <div className={`relative w-24 h-64 ${className}`}>
      <svg
        viewBox="0 0 100 280"
        className="w-full h-full animate-dna-rotate"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <defs>
          <linearGradient id="dna-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={`hsl(${traits.primaryHue}, ${traits.saturation}%, ${traits.brightness}%)`} />
            <stop offset="50%" stopColor={`hsl(${traits.accentHue}, ${traits.saturation}%, ${traits.brightness}%)`} />
            <stop offset="100%" stopColor={`hsl(${traits.primaryHue}, ${traits.saturation}%, ${traits.brightness}%)`} />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {helixPoints.map((point, i) => {
          const y = 20 + i * 20;
          const x1 = 50 + Math.sin(point.angle) * 30;
          const x2 = 50 + Math.sin(point.angle + Math.PI) * 30;
          const opacity1 = 0.3 + Math.cos(point.angle) * 0.7;
          const opacity2 = 0.3 + Math.cos(point.angle + Math.PI) * 0.7;

          return (
            <g key={point.id}>
              {/* Connecting line */}
              <motion.line
                x1={x1}
                y1={y}
                x2={x2}
                y2={y}
                stroke="url(#dna-gradient)"
                strokeWidth="1"
                opacity={0.3}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              />
              
              {/* Left node */}
              <motion.circle
                cx={x1}
                cy={y}
                r={4}
                fill={point.color1}
                opacity={opacity1}
                filter="url(#glow)"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              />
              
              {/* Right node */}
              <motion.circle
                cx={x2}
                cy={y}
                r={4}
                fill={point.color2}
                opacity={opacity2}
                filter="url(#glow)"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.05 + 0.02 }}
              />
            </g>
          );
        })}
      </svg>
      
      {/* Generation label */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
        <span className="text-xs font-mono text-muted-foreground">GEN</span>
        <div className="text-lg font-bold text-primary text-glow-cyan">
          {genome.generation.toString().padStart(3, '0')}
        </div>
      </div>
    </div>
  );
}
