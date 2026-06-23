import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="relative">
        {/* Outer ring */}
        <motion.div
          className="w-16 h-16 rounded-full border-4 border-blue-500/20 border-t-blue-500"
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        {/* Inner ring */}
        <motion.div
          className="absolute inset-2 w-12 h-12 rounded-full border-4 border-cyan-400/20 border-t-cyan-400"
          animate={{ rotate: -360 }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        {/* Dot */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
        </motion.div>
      </div>
    </div>
  );
};

export default LoadingSpinner;