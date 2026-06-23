import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { quizService } from '../services/quizService';
import { 
  FiAward, 
  FiTrendingUp,
  FiClock,
  FiUsers,
  FiStar
} from 'react-icons/fi';

const LeaderboardPage = () => {
  const [loading, setLoading] = useState(true);
  const [leaderboard, setLeaderboard] = useState({
    topScorers: [],
    highestAccuracy: [],
    recentWinners: []
  });

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const response = await quizService.getLeaderboard(10);
      if (response.data.success) {
        setLeaderboard(response.data.leaderboard);
      }
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMedalIcon = (index) => {
    if (index === 0) return <FiAward className="text-2xl text-yellow-400" />;
    if (index === 1) return <FiAward className="text-2xl text-gray-400" />;
    if (index === 2) return <FiAward className="text-2xl text-amber-600" />;
    return <span className="text-sm font-medium text-gray-500">#{index + 1}</span>;
  };

  const getBackgroundColor = (index) => {
    if (index === 0) return 'bg-yellow-500/10 border-yellow-500/20';
    if (index === 1) return 'bg-gray-500/10 border-gray-500/20';
    if (index === 2) return 'bg-amber-500/10 border-amber-500/20';
    return 'hover:bg-white/5';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">
            Leaderboard
          </h1>
          <p className="text-gray-400">
            See who's leading the quiz challenge
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Top Scorers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="glass rounded-2xl p-6 border border-white/5">
              <div className="flex items-center gap-3 mb-6">
                <FiAward className="text-2xl text-yellow-400" />
                <h2 className="text-xl font-bold text-white">Top Scorers</h2>
              </div>

              <div className="space-y-3">
                {leaderboard.topScorers.length > 0 ? (
                  leaderboard.topScorers.map((user, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${getBackgroundColor(index)}`}
                    >
                      <div className="w-10 h-10 flex items-center justify-center">
                        {getMedalIcon(index)}
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-medium">{user.username}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-gray-400">
                            Avg Score: <span className="text-blue-400 font-medium">{user.averageScore}%</span>
                          </span>
                          <span className="text-gray-400">
                            Quizzes: {user.quizzesTaken}
                          </span>
                        </div>
                      </div>
                      {user.achievements && user.achievements.length > 0 && (
                        <div className="flex gap-1">
                          {user.achievements.slice(0, 2).map((ach, i) => (
                            <span key={i} className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-400">
                              {ach}
                            </span>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))
                ) : (
                  <p className="text-gray-400 text-center py-8">No data available</p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Highest Accuracy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass rounded-2xl p-6 border border-white/5"
            >
              <div className="flex items-center gap-3 mb-4">
                <FiTrendingUp className="text-2xl text-green-400" />
                <h2 className="text-lg font-bold text-white">Highest Accuracy</h2>
              </div>

              <div className="space-y-3">
                {leaderboard.highestAccuracy.slice(0, 5).map((user, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-all duration-200">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-500">#{index + 1}</span>
                      <span className="text-white text-sm">{user.username}</span>
                    </div>
                    <span className="text-green-400 text-sm font-medium">{user.accuracy}%</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent Winners */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="glass rounded-2xl p-6 border border-white/5"
            >
              <div className="flex items-center gap-3 mb-4">
                <FiClock className="text-2xl text-purple-400" />
                <h2 className="text-lg font-bold text-white">Recent Winners</h2>
              </div>

              <div className="space-y-3">
                {leaderboard.recentWinners.slice(0, 5).map((winner, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-all duration-200">
                    <div className="flex items-center gap-3">
                      <FiAward className="text-purple-400" />
                      <span className="text-white text-sm">{winner.username}</span>
                    </div>
                    <span className="text-blue-400 text-sm font-medium">
                      {winner.averageScore}%
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div className="glass rounded-xl p-4 border border-white/5 text-center">
            <p className="text-2xl font-bold text-white">
              {leaderboard.topScorers.length}
            </p>
            <p className="text-sm text-gray-400">Total Participants</p>
          </div>
          <div className="glass rounded-xl p-4 border border-white/5 text-center">
            <p className="text-2xl font-bold text-white">
              {leaderboard.topScorers[0]?.averageScore || 0}%
            </p>
            <p className="text-sm text-gray-400">Highest Average Score</p>
          </div>
          <div className="glass rounded-xl p-4 border border-white/5 text-center">
            <p className="text-2xl font-bold text-white">
              {leaderboard.topScorers.filter(u => u.achievements?.includes('Quiz Master')).length || 0}
            </p>
            <p className="text-sm text-gray-400">Quiz Masters</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LeaderboardPage;