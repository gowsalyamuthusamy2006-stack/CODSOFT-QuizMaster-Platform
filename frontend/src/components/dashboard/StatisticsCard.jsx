import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';

const StatisticsCard = ({ icon: Icon, label, value, color, bgColor, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 card-hover group"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-2">{label}</p>
          <p className="text-2xl font-bold text-white">
            {typeof value === 'string' ? (
              value
            ) : (
              <CountUp end={value} duration={2} />
            )}
          </p>
        </div>
        <div className={`p-3 rounded-xl ${bgColor} group-hover:scale-110 transition-transform duration-300`}>
          <Icon className={`text-2xl bg-gradient-to-r ${color} bg-clip-text text-transparent`} />
        </div>
      </div>
      
      {/* Progress Bar (optional) - only show if value is a number) */}
      {typeof value === 'number' && value > 0 && (
        <div className="mt-4">
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className={`h-full bg-gradient-to-r ${color} rounded-full`}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((value / 100) * 100, 100)}%` }}
              transition={{ duration: 1, delay: delay + 0.3 }}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default StatisticsCard;