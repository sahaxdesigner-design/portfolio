import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import logoImg from '@assets/file_00000000adc871fb89c3b977c97e1569_1784219024733.png';

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[200] bg-background flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col items-center gap-6"
          >
            {/* Logo with pulse */}
            <motion.div
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              {/* Soft glow ring behind logo */}
              <motion.div
                className="absolute inset-0 rounded-full bg-primary/20 blur-xl scale-110"
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
              <img
                src={logoImg}
                alt="Sahil Anas Logo"
                className="relative w-20 h-20 object-contain"
                style={{ mixBlendMode: 'screen' }}
                draggable={false}
              />
            </motion.div>

            {/* Thin spinner ring beneath logo */}
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 border-2 border-primary/20 rounded-full" />
              <motion.div
                className="absolute inset-0 border-2 border-primary border-t-transparent rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
