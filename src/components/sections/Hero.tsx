import { motion } from 'framer-motion';
import { useMousePosition } from '@/hooks/use-mouse-position';
import profilePhoto from '@assets/1000782947_1783322623413.png';

export function Hero() {
  const { x, y } = useMousePosition();

  const centerX = typeof window !== 'undefined' ? window.innerWidth / 2 : 0;
  const centerY = typeof window !== 'undefined' ? window.innerHeight / 2 : 0;

  const moveX = (x - centerX) * 0.02;
  const moveY = (y - centerY) * 0.02;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 100, damping: 10 },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Mouse-following radial glow */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none -z-10"
        animate={{ x: x - 300, y: y - 300 }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.5 }}
      />

      {/* Abstract geometric shapes */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-64 h-64 border border-white/5 rounded-full -z-10"
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-96 h-96 border border-primary/10 rounded-full -z-10"
        animate={{ rotate: -360 }}
        transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

        {/* Text content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
          {/* Name */}
          <motion.h1 variants={itemVariants} className="font-display text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight">
            Hi, I'm <br />
            <span className="text-gradient-primary">Sahil Anas</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-muted-foreground font-light max-w-lg leading-relaxed">
            AI Enthusiast · Lifelong Learner · Future Builder
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={itemVariants} className="flex gap-4 mt-4">
            <a href="#contact" className="hover-trigger bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium transition-transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,204,0,0.3)]">
              Let's Connect
            </a>
            <a href="#about" className="hover-trigger glass px-8 py-4 rounded-full font-medium transition-transform hover:scale-105 active:scale-95">
              Explore Work
            </a>
          </motion.div>
        </motion.div>

        {/* Cinematic profile photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="relative h-[500px] md:h-[700px] w-full flex items-center justify-center lg:justify-end"
        >
          <motion.div
            className="relative w-full max-w-[500px] aspect-[4/5] rounded-2xl overflow-hidden glass-card"
            animate={{ x: -moveX, y: -moveY }}
            transition={{ type: 'spring', stiffness: 50, damping: 20 }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10" />
            <motion.img
              src={profilePhoto}
              alt="Sahil Anas"
              className="w-full h-full object-cover"
              animate={{ x: moveX * 2, y: moveY * 2, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 50, damping: 20 }}
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
