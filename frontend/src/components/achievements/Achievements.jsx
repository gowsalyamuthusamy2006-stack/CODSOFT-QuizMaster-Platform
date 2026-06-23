import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiStar, FiLock, FiUnlock, FiCheckCircle } from 'react-icons/fi';

const Achievements = ({ achievements, stats }) => {
  const achievementData = [
    {
      id: 'beginner',
      name: 'Beginner',
      icon: FiAward,
      color: 'from-green-500 to-green-400',
      description: 'Complete your first quiz',
      requirement: 'Take 1 quiz',
      unlocked: stats?.quizzesTaken >= 1
    },
    {
      id: 'intermediate',
      name: 'Intermediate',
      icon: FiStar,
      color: 'from-blue-500 to-blue-400',
      description: 'Show consistent performance',
      requirement: 'Score 60%+ on 3 quizzes',
      unlocked: stats?.quizzesTaken >= 3 && stats?.averageScore >= 60
    },
    {
      id: 'expert',
      name: 'Expert',
      icon: FiStar,
      color: 'from-purple-500 to-purple-400',
      description: 'Master advanced quizzes',
      requirement: 'Score 80%+ on 5 quizzes',
      unlocked: stats?.quizzesTaken >= 5 && stats?.averageScore >= 80
    },
    {
      id: 'quiz-master',
      name: 'Quiz Master',
      icon: FiStar,
      color: 'from-yellow-500 to-yellow-400',
      description: 'Achieve perfection',
      requirement: 'Score 100% on any quiz',
      unlocked: stats?.highestScore === 100
    }
  ];

  const unlockedCount = achievementData.filter(a => a.unlocked).length;

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="glass rounded-2xl p-6 border border-white/5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white">Achievement Progress</h3>
          <span className="text-sm text-gray-400">{unlockedCount}/{achievementData.length}</span>
        </div>
        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(unlockedCount / achievementData.length) * 100}%` }}
            transition={{ duration: 1 }}
          />
        </div>
      </div>

      {/* Achievement Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {achievementData.map((achievement, index) => {
          const Icon = achievement.icon;
          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass rounded-2xl p-6 border transition-all duration-300 ${
                achievement.unlocked
                  ? 'border-white/10 hover:border-blue-500/50'
                  : 'border-white/5 opacity-60'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${achievement.color} flex items-center justify-center flex-shrink-0 ${
                  achievement.unlocked ? 'shadow-lg shadow-blue-500/20' : ''
                }`}>
                  <Icon className="text-white text-2xl" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-lg font-bold text-white">
                      {achievement.name}
                    </h4>
                    {achievement.unlocked ? (
                      <FiCheckCircle className="text-green-400" />
                    ) : (
                      <FiLock className="text-gray-500" />
                    )}
                  </div>
                  <p className="text-gray-400 text-sm">{achievement.description}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-xs text-gray-500">{achievement.requirement}</span>
                    {achievement.unlocked && (
                      <span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400">
                        Unlocked
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Achievements;