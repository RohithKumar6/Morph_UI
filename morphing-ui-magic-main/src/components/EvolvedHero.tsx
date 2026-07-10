import { UIGenome, HEADLINES, SUBHEADLINES, CTA_TEXTS, FontFamily, FontWeight, LetterSpacing, TextTransform, LineHeight } from '@/lib/genome';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

interface EvolvedHeroProps {
  genome: UIGenome;
  isEvolving: boolean;
  onCtaClick: () => void;
  onInteraction: () => void;
}

// Font family mappings
const fontFamilyMap: Record<FontFamily, string> = {
  'syne': "'Syne', sans-serif",
  'space-mono': "'Space Mono', monospace",
  'inter': "'Inter', sans-serif",
  'playfair': "'Playfair Display', serif",
  'bebas': "'Bebas Neue', sans-serif",
  'montserrat': "'Montserrat', sans-serif",
};

// Font weight mappings
const fontWeightMap: Record<FontWeight, number> = {
  'normal': 400,
  'medium': 500,
  'semibold': 600,
  'bold': 700,
  'extrabold': 800,
};

// Letter spacing mappings
const letterSpacingMap: Record<LetterSpacing, string> = {
  'tighter': '-0.05em',
  'tight': '-0.025em',
  'normal': '0',
  'wide': '0.025em',
  'wider': '0.05em',
};

// Text transform mappings
const textTransformMap: Record<TextTransform, string> = {
  'none': 'none',
  'uppercase': 'uppercase',
  'lowercase': 'lowercase',
  'capitalize': 'capitalize',
};

// Line height mappings
const lineHeightMap: Record<LineHeight, string> = {
  'tight': '1.1',
  'snug': '1.25',
  'normal': '1.4',
  'relaxed': '1.6',
};

export function EvolvedHero({ genome, isEvolving, onCtaClick, onInteraction }: EvolvedHeroProps) {
  const { traits } = genome;

  // Dynamic colors based on genome
  const primaryColor = `hsl(${traits.primaryHue}, ${traits.saturation}%, ${traits.brightness}%)`;
  const accentColor = `hsl(${traits.accentHue}, ${traits.saturation}%, ${traits.brightness}%)`;
  const glowColor = `hsl(${traits.primaryHue}, ${traits.saturation}%, ${traits.brightness}% / 0.4)`;

  // Layout classes
  const layoutClasses = {
    'centered': 'text-center items-center',
    'left-aligned': 'text-left items-start',
    'split': 'text-left items-start lg:text-center lg:items-center',
    'asymmetric': 'text-left items-start lg:ml-[15%]',
  };

  const heroSizeClasses = {
    'compact': 'min-h-[60vh] py-16',
    'medium': 'min-h-[80vh] py-24',
    'large': 'min-h-screen py-32',
  };

  const spacingClasses = {
    'tight': 'gap-4',
    'normal': 'gap-6',
    'relaxed': 'gap-10',
  };

  const headlineSizeClasses = {
    'medium': 'text-4xl md:text-5xl lg:text-6xl',
    'large': 'text-5xl md:text-6xl lg:text-7xl',
    'massive': 'text-6xl md:text-7xl lg:text-8xl',
  };

  const subheadlineSizeClasses = {
    'small': 'text-base md:text-lg',
    'medium': 'text-lg md:text-xl',
    'large': 'text-xl md:text-2xl',
  };

  const ctaVariant = traits.ctaStyle === 'solid' ? 'default' 
    : traits.ctaStyle === 'gradient' ? 'gradient'
    : traits.ctaStyle === 'outline' ? 'outline'
    : 'glow';

  const ctaSizeMap = {
    'small': 'default' as const,
    'medium': 'lg' as const,
    'large': 'xl' as const,
  };

  const ctaPositionClasses = {
    'left': 'justify-start',
    'center': 'justify-center',
    'right': 'justify-end',
  };

  return (
    <section
      className={`relative w-full ${heroSizeClasses[traits.heroSize]} flex ${layoutClasses[traits.layoutVariant]}`}
      style={{
        // Dynamic gradient background
        background: `
          radial-gradient(ellipse at 30% 20%, ${primaryColor}15, transparent 50%),
          radial-gradient(ellipse at 70% 80%, ${accentColor}10, transparent 50%),
          radial-gradient(ellipse at 50% 50%, hsl(220, 20%, 4%) 0%, hsl(220, 25%, 2%) 100%)
        `,
      }}
      onMouseMove={onInteraction}
    >
      {/* Animated background blobs */}
      <motion.div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full blur-3xl animate-morph"
          style={{
            background: `radial-gradient(circle, ${primaryColor}20, transparent 70%)`,
            top: '10%',
            left: '20%',
          }}
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full blur-3xl animate-morph"
          style={{
            background: `radial-gradient(circle, ${accentColor}15, transparent 70%)`,
            bottom: '10%',
            right: '20%',
            animationDelay: '-5s',
          }}
          animate={{
            x: [0, -40, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Content */}
      <div className={`relative z-10 container mx-auto px-6 flex flex-col ${spacingClasses[traits.spacing]} ${layoutClasses[traits.layoutVariant]}`}>
        {/* Generation badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 px-4 py-2 bg-card/50 backdrop-blur-sm border border-border rounded-full"
        >
          <div
            className="w-2 h-2 rounded-full animate-alive"
            style={{ backgroundColor: primaryColor }}
          />
          <span className="text-xs font-mono text-muted-foreground">
            Generation {genome.generation} • Organism ID: {genome.id.slice(0, 8)}
          </span>
        </motion.div>

        {/* Headline */}
        <AnimatePresence mode="wait">
          <motion.h1
            key={`headline-${traits.headlineIndex}-${genome.id}`}
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -30, filter: 'blur(10px)' }}
            transition={{ duration: 0.5 }}
            className={`max-w-4xl ${headlineSizeClasses[traits.headlineSize]}`}
            style={{
              fontFamily: fontFamilyMap[traits.headlineFont],
              fontWeight: fontWeightMap[traits.headlineWeight],
              letterSpacing: letterSpacingMap[traits.headlineLetterSpacing],
              textTransform: textTransformMap[traits.headlineTransform] as any,
              lineHeight: lineHeightMap[traits.headlineLineHeight],
              textShadow: isEvolving ? `0 0 40px ${glowColor}` : 'none',
            }}
          >
            <span className="text-foreground">{HEADLINES[traits.headlineIndex].split(' ').slice(0, -2).join(' ')} </span>
            <span style={{ color: primaryColor }} className="text-glow-cyan">
              {HEADLINES[traits.headlineIndex].split(' ').slice(-2).join(' ')}
            </span>
          </motion.h1>
        </AnimatePresence>

        {/* Subheadline */}
        <AnimatePresence mode="wait">
          <motion.p
            key={`subheadline-${traits.subheadlineIndex}-${genome.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`max-w-2xl text-muted-foreground ${subheadlineSizeClasses[traits.subheadlineSize]}`}
            style={{
              fontFamily: fontFamilyMap[traits.subheadlineFont],
              fontWeight: fontWeightMap[traits.subheadlineWeight],
              letterSpacing: letterSpacingMap[traits.subheadlineLetterSpacing],
            }}
          >
            {SUBHEADLINES[traits.subheadlineIndex]}
          </motion.p>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`flex ${ctaPositionClasses[traits.ctaPosition]} w-full max-w-2xl`}
        >
          <Button
            variant={ctaVariant}
            size={ctaSizeMap[traits.ctaSize]}
            onClick={onCtaClick}
            className="group"
            style={{
              fontFamily: fontFamilyMap[traits.ctaFont],
              fontWeight: fontWeightMap[traits.ctaWeight],
              textTransform: textTransformMap[traits.ctaTransform] as any,
              ...(ctaVariant === 'default' || ctaVariant === 'glow'
                ? { backgroundColor: primaryColor }
                : ctaVariant === 'outline'
                ? { borderColor: primaryColor, color: primaryColor }
                : {})
            }}
          >
            <Sparkles className="w-5 h-5 mr-2" />
            {CTA_TEXTS[traits.ctaTextIndex]}
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>

      {/* Evolution flash effect */}
      <AnimatePresence>
        {isEvolving && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 pointer-events-none"
            style={{
              backgroundSize: '200% 100%',
              animation: 'gradient-shift 1s ease-in-out',
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
