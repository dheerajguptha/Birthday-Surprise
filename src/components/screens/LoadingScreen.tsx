import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export const LoadingScreen: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
      className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
        className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white/80 shadow-[0_12px_32px_rgba(236,72,153,0.22)]"
      >
        <Heart className="h-10 w-10 fill-pink-500 text-pink-500" />
      </motion.div>

      <h1 className="font-cursive text-3xl font-bold text-pink-600">
        Loading your surprise...
      </h1>

      <div className="mt-4 h-2 w-44 overflow-hidden rounded-full bg-white/75 shadow-inner">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.0, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-1/2 rounded-full bg-gradient-to-r from-pink-400 to-rose-400"
        />
      </div>
    </motion.div>
  );
};
