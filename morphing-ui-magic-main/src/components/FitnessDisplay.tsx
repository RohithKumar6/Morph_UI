import { motion } from 'framer-motion';
import { EngagementMetrics, calculateFitness, normalizeFitness, getFitnessGrade } from '@/lib/fitness';
import { Activity, MousePointerClick, ArrowDownUp, Clock, Zap, Target } from 'lucide-react';

interface FitnessDisplayProps {
  metrics: EngagementMetrics;
  className?: string;
}

export function FitnessDisplay({ metrics, className = '' }: FitnessDisplayProps) {
  const fitness = calculateFitness(metrics);
  const normalized = normalizeFitness(fitness);
  const grade = getFitnessGrade(normalized);

  const metricItems = [
    { icon: MousePointerClick, label: 'Clicks', value: metrics.clicks, color: 'primary' },
    { icon: Target, label: 'CTA Hits', value: metrics.ctaClicks, color: 'success' },
    { icon: ArrowDownUp, label: 'Scroll', value: `${metrics.scrollDepth}%`, color: 'accent' },
    { icon: Clock, label: 'Time', value: `${metrics.timeOnPage}s`, color: 'warning' },
    { icon: Zap, label: 'Actions', value: metrics.interactions, color: 'primary' },
  ];

  return (
    <div className={`bg-card/50 backdrop-blur-sm border border-border rounded-xl p-4 ${className}`}>
      {/* Fitness Score */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-muted-foreground">Fitness Score</span>
        </div>
        <div className="flex items-center gap-2">
          <motion.span
            key={fitness}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-2xl font-bold font-mono text-primary text-glow-cyan"
          >
            {fitness.toFixed(1)}
          </motion.span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative h-3 bg-muted rounded-full overflow-hidden mb-4">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-accent to-success rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${normalized}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
      </div>

      {/* Grade */}
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm text-muted-foreground">{grade.label}</span>
        <span className={`text-xl font-bold ${
          grade.color === 'success' ? 'text-success' :
          grade.color === 'primary' ? 'text-primary' :
          grade.color === 'warning' ? 'text-warning' :
          grade.color === 'accent' ? 'text-accent' :
          'text-destructive'
        }`}>
          {grade.grade}
        </span>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-5 gap-2">
        {metricItems.map((item) => (
          <div key={item.label} className="text-center">
            <item.icon className={`w-4 h-4 mx-auto mb-1 ${
              item.color === 'primary' ? 'text-primary' :
              item.color === 'success' ? 'text-success' :
              item.color === 'accent' ? 'text-accent' :
              'text-warning'
            }`} />
            <div className="text-xs font-mono text-foreground">{item.value}</div>
            <div className="text-[10px] text-muted-foreground">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
