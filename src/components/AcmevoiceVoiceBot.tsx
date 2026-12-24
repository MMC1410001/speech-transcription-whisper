import { motion, AnimatePresence } from 'framer-motion';
import { AcmevoiceAvatar } from './AcmevoiceAvatar';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { useState, useCallback } from 'react';
import { Mic, MicOff, LogOut } from 'lucide-react';

const stateMessages = {
  idle: 'Tap to talk to Acmevoice',
  listening: 'I\'m listening...',
  processing: 'Let me think...',
  speaking: 'Here\'s what I found...',
};

// Check for reduced motion preference
const prefersReducedMotion = typeof window !== 'undefined' 
  ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
  : false;

export const AcmevoiceVoiceBot = () => {
  const { state, startListening, stopListening, isSupported } = useSpeechRecognition();
  const [isMuted, setIsMuted] = useState(false);
  const [hasLeft, setHasLeft] = useState(false);

  const handleTap = () => {
    if (isMuted || hasLeft) return;
    if (state === 'idle') {
      startListening();
    } else if (state === 'listening') {
      stopListening();
    }
  };

  const handleMuteToggle = useCallback(() => {
    if (hasLeft) return;
    setIsMuted(prev => {
      if (!prev && state === 'listening') {
        stopListening();
      }
      return !prev;
    });
  }, [state, stopListening, hasLeft]);

  const handleLeave = useCallback(() => {
    if (state === 'listening') {
      stopListening();
    }
    setHasLeft(true);
    setIsMuted(true);
  }, [state, stopListening]);

  const handleRejoin = useCallback(() => {
    setHasLeft(false);
    setIsMuted(false);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden">
      {/* Noise texture overlay */}
      <div className="absolute inset-0 noise-texture pointer-events-none opacity-50" />
      
      {/* Animated gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 100% 80% at 50% 100%, hsl(220 25% 12%) 0%, hsl(220 28% 4%) 100%)',
          }}
        />
        
        {/* Ambient glow behind avatar */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px]"
          animate={prefersReducedMotion ? {} : {
            background: state === 'listening' 
              ? 'radial-gradient(circle, hsl(174 80% 50% / 0.15) 0%, transparent 60%)'
              : state === 'processing'
              ? 'radial-gradient(circle, hsl(42 95% 58% / 0.12) 0%, transparent 60%)'
              : state === 'speaking'
              ? 'radial-gradient(circle, hsl(275 75% 62% / 0.12) 0%, transparent 60%)'
              : 'radial-gradient(circle, hsl(174 80% 50% / 0.06) 0%, transparent 60%)',
          }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        
        {/* Floating ambient orbs */}
        {!prefersReducedMotion && (
          <>
            <motion.div
              className="absolute top-[20%] left-[15%] w-64 h-64 rounded-full blur-3xl"
              style={{ background: 'hsl(174 80% 50% / 0.04)' }}
              animate={{
                x: [0, 30, 0],
                y: [0, -20, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute bottom-[25%] right-[10%] w-48 h-48 rounded-full blur-3xl"
              style={{ background: 'hsl(275 75% 62% / 0.03)' }}
              animate={{
                x: [0, -25, 0],
                y: [0, 15, 0],
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute top-[60%] left-[20%] w-32 h-32 rounded-full blur-2xl"
              style={{ background: 'hsl(42 95% 58% / 0.03)' }}
              animate={{
                x: [0, 20, 0],
                y: [0, 25, 0],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </>
        )}
      </div>
      
      {/* Vignette overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 55% at 50% 50%, transparent 20%, hsl(220 28% 4% / 0.5) 100%)' }}
      />

      {/* Main content - vertically balanced */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 w-full px-6">
        {/* Name with elegant typography */}
        <motion.div
          className="mb-8 md:mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-display text-3xl md:text-4xl font-extralight tracking-[0.2em] text-foreground/95 uppercase">
            Acmevoice
          </h1>
          <motion.div 
            className="mt-2 h-px mx-auto bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </motion.div>

        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <AcmevoiceAvatar state={state} onClick={handleTap} />
        </motion.div>

        {/* Status message with improved hierarchy */}
        <motion.div
          className="mt-10 md:mt-14 h-12 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={state}
              className="text-sm md:text-base text-muted-foreground/80 text-center tracking-wide font-light"
              initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              {stateMessages[state]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Browser support warning */}
        <AnimatePresence>
          {!isSupported && (
            <motion.p
              className="mt-4 text-xs text-destructive/70 text-center max-w-xs"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: 0.8 }}
            >
              Speech recognition is not supported in your browser. Try Chrome or Edge.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Control buttons */}
      <motion.div
        className="absolute bottom-16 md:bottom-20 flex items-center gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        {/* Mute button */}
        <motion.button
          className={`relative w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-colors duration-300 ${
            isMuted 
              ? 'bg-destructive/20 border border-destructive/40' 
              : 'bg-card/40 border border-primary/20 hover:border-primary/40'
          } backdrop-blur-sm`}
          onClick={handleMuteToggle}
          disabled={hasLeft}
          whileHover={prefersReducedMotion || hasLeft ? {} : { scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          aria-label={isMuted ? 'Unmute microphone' : 'Mute microphone'}
        >
          <AnimatePresence mode="wait">
            {isMuted ? (
              <motion.div
                key="muted"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
              >
                <MicOff className="w-5 h-5 md:w-6 md:h-6 text-destructive" />
              </motion.div>
            ) : (
              <motion.div
                key="unmuted"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
              >
                <Mic className="w-5 h-5 md:w-6 md:h-6 text-muted-foreground" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Leave button */}
        <motion.button
          className={`relative w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-colors duration-300 ${
            hasLeft 
              ? 'bg-primary/20 border border-primary/40' 
              : 'bg-card/40 border border-destructive/20 hover:border-destructive/40 hover:bg-destructive/10'
          } backdrop-blur-sm`}
          onClick={hasLeft ? handleRejoin : handleLeave}
          whileHover={prefersReducedMotion ? {} : { scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          aria-label={hasLeft ? 'Rejoin conversation' : 'Leave conversation'}
        >
          <motion.div
            animate={hasLeft ? { rotate: 180 } : { rotate: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LogOut className={`w-5 h-5 md:w-6 md:h-6 ${hasLeft ? 'text-primary' : 'text-muted-foreground'}`} />
          </motion.div>
        </motion.button>
      </motion.div>

      {/* Left state overlay */}
      <AnimatePresence>
        {hasLeft && (
          <motion.div
            className="absolute inset-0 bg-background/60 backdrop-blur-sm z-20 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.1 }}
            >
              <p className="text-lg md:text-xl text-foreground/80 font-light mb-2">You've left the conversation</p>
              <p className="text-sm text-muted-foreground/60">Tap the button below to rejoin</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle footer */}
      <motion.div
        className="absolute bottom-6 text-xs text-muted-foreground/30 tracking-widest uppercase font-light"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        Voice-powered assistant
      </motion.div>
    </div>
  );
};