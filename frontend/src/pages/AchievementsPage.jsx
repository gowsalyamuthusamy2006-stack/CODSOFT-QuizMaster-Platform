import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { 
  FiAward, 
  FiStar, 
  FiLock, 
  FiCheckCircle,
  FiTrendingUp,
  FiTarget
} from 'react-icons/fi';

const AchievementsPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalQuizzes: 0,
    quizzesTaken: 0,
    averageScore: 0,
    highestScore: 0
  });

  useEffect(() => {
    if (user?.stats) {
      setStats({
        totalQuizzes: user.stats.totalQuizzes || 0,
        quizzesTaken: user.stats.quizzesTaken || 0,
        averageScore: user.stats.averageScore || 0,
        highestScore: user.stats.highestScore || 0
      });
    }
  }, [user]);

  const achievements = [
    {
      id: 'beginner',
      name: 'Beginner',
      icon: FiAward,
      color: 'from-green-500 to-green-400',
      description: 'Complete your first quiz',
      requirement: 'Take 1 quiz',
      unlocked: stats.quizzesTaken >= 1
    },
    {
      id: 'intermediate',
      name: 'Intermediate',
      icon: FiStar,
      color: 'from-blue-500 to-blue-400',
      description: 'Show consistent performance',
      requirement: 'Score 60%+ on 3 quizzes',
      unlocked: stats.quizzesTaken >= 3 && stats.averageScore >= 60
    },
    {
      id: 'expert',
      name: 'Expert',
      icon: FiTrendingUp,
      color: 'from-purple-500 to-purple-400',
      description: 'Master advanced quizzes',
      requirement: 'Score 80%+ on 5 quizzes',
      unlocked: stats.quizzesTaken >= 5 && stats.averageScore >= 80
    },
    {
      id: 'quiz-master',
      name: 'Quiz Master',
      icon: FiTarget,
      color: 'from-yellow-500 to-yellow-400',
      description: 'Achieve perfection',
      requirement: 'Score 100% on any quiz',
      unlocked: stats.highestScore === 100
    }
  ];

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">
            Your Achievements
          </h1>
          <p className="text-gray-400">
            {unlockedCount} of {achievements.length} badges unlocked
          </p>
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="glass rounded-xl p-4 border border-white/5 text-center">
            <p className="text-2xl font-bold text-white">{stats.quizzesTaken}</p>
            <p className="text-sm text-gray-400">Quizzes Taken</p>
          </div>
          <div className="glass rounded-xl p-4 border border-white/5 text-center">
            <p className="text-2xl font-bold text-white">{Math.round(stats.averageScore)}%</p>
            <p className="text-sm text-gray-400">Average Score</p>
          </div>
          <div className="glass rounded-xl p-4 border border-white/5 text-center">
            <p className="text-2xl font-bold text-white">{Math.round(stats.highestScore)}%</p>
            <p className="text-sm text-gray-400">Highest Score</p>
          </div>
          <div className="glass rounded-xl p-4 border border-white/5 text-center">
            <p className="text-2xl font-bold text-white">{unlockedCount}</p>
            <p className="text-sm text-gray-400">Badges Earned</p>
          </div>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className={`glass rounded-2xl p-6 border transition-all duration-300 ${
                  achievement.unlocked
                    ? 'border-white/10 hover:border-blue-500/50'
                    : 'border-white/5 opacity-50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${achievement.color} flex items-center justify-center flex-shrink-0 ${
                    achievement.unlocked ? 'shadow-lg shadow-blue-500/20' : ''
                  }`}>
                    <Icon className="text-white text-3xl" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-lg font-bold text-white">
                        {achievement.name}
                      </h3>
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
    </div>
  );
};

export default AchievementsPage;