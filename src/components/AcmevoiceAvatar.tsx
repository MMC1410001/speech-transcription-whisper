import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import type { VoiceState } from '@/hooks/useSpeechRecognition';
import { useMemo } from 'react';

interface AcmevoiceAvatarProps {
  state: VoiceState;
  onClick: () => void;
}

const stateLabels = {
  idle: 'Tap to speak',
  listening: 'Listening...',
  processing: 'Thinking...',
  speaking: 'Speaking...',
};

export const AcmevoiceAvatar = ({ state, onClick }: AcmevoiceAvatarProps) => {
  const prefersReducedMotion = useReducedMotion();
  const isActive = state !== 'idle';

  // Generate stable random values for waveform bars
  const waveformBars = useMemo(() => 
    [...Array(7)].map((_, i) => ({
      baseHeight: 12 + (i % 3) * 4,
      maxHeight: 28 + Math.sin(i * 0.8) * 20,
      delay: i * 0.08,
      duration: 0.4 + (i % 2) * 0.15,
    })), 
  []);

  // State-based glow colors
  const getGlowStyle = () => {
    switch (state) {
      case 'listening':
        return { boxShadow: '0 0 100px 35px hsl(174 80% 50% / 0.35), 0 0 200px 80px hsl(174 80% 50% / 0.15)' };
      case 'processing':
        return { boxShadow: '0 0 100px 35px hsl(42 95% 58% / 0.3), 0 0 180px 70px hsl(42 95% 58% / 0.12)' };
      case 'speaking':
        return { boxShadow: '0 0 100px 35px hsl(275 75% 62% / 0.3), 0 0 180px 70px hsl(275 75% 62% / 0.12)' };
      default:
        return { boxShadow: '0 0 60px 20px hsl(174 80% 50% / 0.1), 0 0 120px 50px hsl(174 80% 50% / 0.05)' };
    }
  };

  // State-based gradient
  const getGradientColors = () => {
    switch (state) {
      case 'listening':
        return 'from-acmevoice-listening via-acmevoice-glow-warm to-acmevoice-listening';
      case 'processing':
        return 'from-acmevoice-processing via-amber-400 to-acmevoice-processing';
      case 'speaking':
        return 'from-acmevoice-speaking via-purple-400 to-acmevoice-speaking';
      default:
        return 'from-acmevoice-idle via-secondary to-acmevoice-idle';
    }
  };

  return (
    <motion.button
      className="relative flex items-center justify-center outline-none focus:outline-none cursor-pointer select-none"
      onClick={onClick}
      whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      aria-label={stateLabels[state]}
    >
      {/* Outer breathing rings - idle state */}
      <AnimatePresence>
        {state === 'idle' && !prefersReducedMotion && (
          <>
            <motion.div
              className="absolute w-48 h-48 md:w-64 md:h-64 rounded-full border border-primary/10"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{
                scale: [1, 1.12, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: [0.4, 0, 0.2, 1],
              }}
            />
            <motion.div
              className="absolute w-52 h-52 md:w-72 md:h-72 rounded-full border border-primary/5"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: [0.4, 0, 0.2, 1],
                delay: 0.5,
              }}
            />
          </>
        )}
      </AnimatePresence>

      {/* Active state ripples */}
      <AnimatePresence>
        {isActive && !prefersReducedMotion && (
          <>
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={`ripple-${i}`}
                className={`absolute w-44 h-44 md:w-56 md:h-56 rounded-full border-2 ${
                  state === 'listening' ? 'border-acmevoice-listening/40' :
                  state === 'processing' ? 'border-acmevoice-processing/40' :
                  'border-acmevoice-speaking/40'
                }`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{
                  scale: [0.9, 1.6 + i * 0.25],
                  opacity: [0.6, 0],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: [0.4, 0, 0.2, 1],
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Orbiting particles for processing */}
      <AnimatePresence>
        {state === 'processing' && !prefersReducedMotion && (
          <>
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={`orbit-${i}`}
                className="absolute w-2 h-2 rounded-full bg-acmevoice-processing"
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: [0.4, 0.9, 0.4],
                  rotate: 360,
                }}
                exit={{ opacity: 0 }}
                style={{
                  transformOrigin: 'center',
                }}
                transition={{
                  opacity: {
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  rotate: {
                    duration: 3 + i * 0.5,
                    repeat: Infinity,
                    ease: 'linear',
                  },
                }}
              >
                <motion.div
                  className="absolute w-2 h-2 rounded-full bg-acmevoice-processing"
                  style={{
                    x: 70 + i * 8,
                  }}
                  animate={{
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              </motion.div>
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Main avatar container */}
      <motion.div
        className={`relative w-40 h-40 md:w-52 md:h-52 rounded-full bg-gradient-to-br ${getGradientColors()} flex items-center justify-center overflow-hidden`}
        animate={prefersReducedMotion ? {} : {
          scale: isActive ? [1, 1.02, 1] : [1, 1.015, 1],
          ...getGlowStyle(),
        }}
        transition={{
          scale: {
            duration: isActive ? 1.2 : 5,
            repeat: Infinity,
            ease: [0.4, 0, 0.2, 1],
          },
          boxShadow: {
            duration: 0.5,
            ease: 'easeOut',
          },
        }}
      >
        {/* Inner glass layer */}
        <div className="absolute inset-[3px] rounded-full bg-gradient-to-br from-background/95 via-card/90 to-background/95 backdrop-blur-sm" />
        
        {/* Subtle inner ring */}
        <div className="absolute inset-3 rounded-full border border-primary/10" />

        {/* Waveform visualization for listening/speaking */}
        <AnimatePresence mode="wait">
          {(state === 'listening' || state === 'speaking') && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center gap-1.5"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              {waveformBars.map((bar, i) => (
                <motion.div
                  key={i}
                  className={`w-1.5 md:w-2 rounded-full ${
                    state === 'listening' 
                      ? 'bg-gradient-to-t from-acmevoice-listening/80 to-acmevoice-glow' 
                      : 'bg-gradient-to-t from-acmevoice-speaking/80 to-purple-400'
                  }`}
                  animate={prefersReducedMotion ? { height: 24 } : {
                    height: [bar.baseHeight, bar.maxHeight, bar.baseHeight],
                  }}
                  transition={{
                    duration: bar.duration,
                    repeat: Infinity,
                    delay: bar.delay,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Processing indicator */}
        <AnimatePresence>
          {state === 'processing' && (
            <motion.div
              className="absolute inset-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, rotate: 360 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{
                opacity: { duration: 0.3 },
                scale: { duration: 0.3 },
                rotate: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'linear',
                },
              }}
            >
              <div className="w-full h-full rounded-full border-[3px] border-transparent border-t-acmevoice-processing border-r-acmevoice-processing/50" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Center icon for idle */}
        <AnimatePresence>
          {state === 'idle' && (
            <motion.div
              className="relative z-10"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="w-14 h-14 md:w-18 md:h-18 rounded-full gradient-acmevoice flex items-center justify-center shadow-lg"
                animate={prefersReducedMotion ? {} : {
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: [0.4, 0, 0.2, 1],
                }}
              >
                <svg
                  className="w-6 h-6 md:w-8 md:h-8 text-primary-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                  />
                </svg>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Hover glow indicator */}
      <motion.div
        className="absolute inset-0 rounded-full pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        style={{
          background: 'radial-gradient(circle, hsl(174 80% 50% / 0.1) 0%, transparent 70%)',
        }}
      />
    </motion.button>
  );
};