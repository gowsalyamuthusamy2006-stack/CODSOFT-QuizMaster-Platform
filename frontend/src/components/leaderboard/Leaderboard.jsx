import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { quizService } from '../../services/quizService';
import { 
  FiTrophy, 
  FiAward, 
  FiMedal,
  FiTrendingUp,
  FiStar,
  FiUsers,
  FiClock
} from 'react-icons/fi';

const Leaderboard = () => {
  const [loading, setLoading] = useState(true);
  const [leaderboard, setLeaderboard] = useState({
    topScorers: [],
    highestAccuracy: [],
    recentWinners: []
  });
  const [userRank, setUserRank] = useState(null);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      
      // Get leaderboard
      const response = await quizService.getLeaderboard(10);
      if (response.data.success) {
        setLeaderboard(response.data.leaderboard);
      }

      // Get user rank
      try {
        const rankResponse = await quizService.getUserRank();
        if (rankResponse.data.success) {
          setUserRank(rankResponse.data.rank);
        }
      } catch (error) {
        console.error('Error fetching user rank:', error);
      }
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMedalColor = (index) => {
    if (index === 0) return 'text-yellow-400';
    if (index === 1) return 'text-gray-400';
    if (index === 2) return 'text-amber-600';
    return 'text-gray-600';
  };

  const getMedalIcon = (index) => {
    if (index === 0) return <FiTrophy className="text-2xl text-yellow-400" />;
    if (index === 1) return <FiMedal className="text-2xl text-gray-400" />;
    if (index === 2) return <FiMedal className="text-2xl text-amber-600" />;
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
    <div className="space-y-8">
      {/* User Rank Card */}
      {userRank && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-6 border border-white/5"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400">
                <FiUsers className="text-white text-2xl" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Your Rank</p>
                <p className="text-2xl font-bold text-white">
                  #{userRank.position} of {userRank.totalUsers}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="text-gray-400 text-sm">Top Percentile</p>
                <p className="text-xl font-bold text-blue-400">
                  Top {userRank.topPercentile}%
                </p>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="text-center">
                <p className="text-gray-400 text-sm">Total Participants</p>
                <p className="text-xl font-bold text-white">
                  {userRank.totalUsers}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Top Scorers */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="glass rounded-2xl p-6 border border-white/5"
      >
        <div className="flex items-center gap-3 mb-6">
          <FiTrophy className="text-2xl text-yellow-400" />
          <h2 className="text-xl font-bold text-white">Top Scorers</h2>
          <span className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-400 ml-auto">
            Highest Average Scores
          </span>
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
                    {user.highestScore && (
                      <span className="text-gray-400">
                        Best: <span className="text-green-400 font-medium">{user.highestScore}%</span>
                      </span>
                    )}
                  </div>
                </div>
                {user.achievements && user.achievements.length > 0 && (
                  <div className="flex gap-1">
                    {user.achievements.slice(0, 2).map((ach, i) => (
                      <span key={i} className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-400">
                        {ach}
                      </span>
                    ))}
                    {user.achievements.length > 2 && (
                      <span className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-400">
                        +{user.achievements.length - 2}
                      </span>
                    )}
                  </div>
                )}
              </motion.div>
            ))
          ) : (
            <p className="text-gray-400 text-center py-8">No data available</p>
          )}
        </div>
      </motion.div>

      {/* Highest Accuracy & Recent Winners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            {leaderboard.highestAccuracy.length > 0 ? (
              leaderboard.highestAccuracy.slice(0, 5).map((user, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-all duration-200">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-500">#{index + 1}</span>
                    <span className="text-white text-sm font-medium">{user.username}</span>
                    {user.achievements && user.achievements.includes('Quiz Master') && (
                      <FiStar className="text-yellow-400 text-sm" />
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-green-400 text-sm font-medium">{user.accuracy}%</span>
                    <span className="text-xs text-gray-500">
                      {user.totalCorrect + user.totalWrong} attempts
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-center py-4 text-sm">No data available</p>
            )}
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
            {leaderboard.recentWinners.length > 0 ? (
              leaderboard.recentWinners.slice(0, 5).map((winner, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-all duration-200">
                  <div className="flex items-center gap-3">
                    <FiAward className="text-purple-400" />
                    <span className="text-white text-sm font-medium">{winner.username}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-blue-400 text-sm font-medium">
                      {winner.averageScore}%
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(winner.lastResult).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-center py-4 text-sm">No recent winners</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Leaderboard;