import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { quizService } from '../../services/quizService';
import { 
  FiBookOpen, 
  FiTrendingUp, 
  FiAward, 
  FiTarget,
  FiPlus,
  FiArrowRight,
  FiBarChart2,
  FiClock,
  FiCheckCircle,
  FiXCircle
} from 'react-icons/fi';
import CountUp from 'react-countup';

const Dashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalQuizzes: 0,
    quizzesTaken: 0,
    averageScore: 0,
    highestScore: 0
  });
  const [recentQuizzes, setRecentQuizzes] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [recentResults, setRecentResults] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Get user stats
      if (user?.stats) {
        setStats({
          totalQuizzes: user.stats.totalQuizzes || 0,
          quizzesTaken: user.stats.quizzesTaken || 0,
          averageScore: user.stats.averageScore || 0,
          highestScore: user.stats.highestScore || 0
        });
      }

      // Get my quizzes
      const quizzesResponse = await quizService.getMyQuizzes();
      if (quizzesResponse.data.success) {
        setRecentQuizzes(quizzesResponse.data.quizzes.slice(0, 5));
      }

      // Get recent results
      const resultsResponse = await quizService.getMyResults();
      if (resultsResponse.data.success) {
        setRecentResults(resultsResponse.data.results.slice(0, 5));
      }

      // Get achievements
      if (user?.achievements) {
        setAchievements(user.achievements);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      icon: FiBookOpen,
      label: 'Total Quizzes',
      value: stats.totalQuizzes,
      color: 'from-blue-500 to-cyan-400',
      bgColor: 'bg-blue-500/10'
    },
    {
      icon: FiTrendingUp,
      label: 'Quizzes Taken',
      value: stats.quizzesTaken,
      color: 'from-purple-500 to-purple-400',
      bgColor: 'bg-purple-500/10'
    },
    {
      icon: FiAward,
      label: 'Average Score',
      value: `${Math.round(stats.averageScore)}%`,
      color: 'from-green-500 to-green-400',
      bgColor: 'bg-green-500/10'
    },
    {
      icon: FiTarget,
      label: 'Highest Score',
      value: `${Math.round(stats.highestScore)}%`,
      color: 'from-yellow-500 to-yellow-400',
      bgColor: 'bg-yellow-500/10'
    }
  ];

  const getScoreColor = (percentage) => {
    if (percentage >= 80) return 'text-green-400';
    if (percentage >= 60) return 'text-yellow-400';
    return 'text-red-400';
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
    <div>
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-3xl md:text-4xl font-bold">
          Welcome back,{' '}
          <span className="gradient-text">{user?.username || 'User'}!</span>
        </h1>
        <p className="text-gray-400 mt-2">
          Here's your quiz performance overview
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 card-hover"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
                <p className="text-2xl font-bold text-white">
                  {typeof stat.value === 'string' ? (
                    stat.value
                  ) : (
                    <CountUp end={stat.value} duration={2} />
                  )}
                </p>
              </div>
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <stat.icon className={`text-2xl bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Link to="/create-quiz">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass rounded-2xl p-6 border border-white/5 hover:border-blue-500/50 transition-all duration-300 card-hover cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400">
                <FiPlus className="text-white text-2xl" />
              </div>
              <div>
                <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors duration-300">
                  Create New Quiz
                </h3>
                <p className="text-gray-400 text-sm">Build a custom quiz</p>
              </div>
              <FiArrowRight className="ml-auto text-gray-400 group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-300" />
            </div>
          </motion.div>
        </Link>

        <Link to="/leaderboard">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass rounded-2xl p-6 border border-white/5 hover:border-purple-500/50 transition-all duration-300 card-hover cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-purple-400">
                <FiBarChart2 className="text-white text-2xl" />
              </div>
              <div>
                <h3 className="font-semibold text-white group-hover:text-purple-400 transition-colors duration-300">
                  View Leaderboard
                </h3>
                <p className="text-gray-400 text-sm">See top performers</p>
              </div>
              <FiArrowRight className="ml-auto text-gray-400 group-hover:text-purple-400 group-hover:translate-x-1 transition-all duration-300" />
            </div>
          </motion.div>
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Quizzes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass rounded-2xl p-6 border border-white/5"
        >
          <h3 className="text-xl font-bold text-white mb-4">Your Quizzes</h3>
          {recentQuizzes.length > 0 ? (
            <div className="space-y-3">
              {recentQuizzes.map((quiz, index) => (
                <Link
                  key={quiz._id}
                  to={`/take-quiz/${quiz._id}`}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all duration-200 group"
                >
                  <div>
                    <p className="text-white font-medium group-hover:text-blue-400 transition-colors duration-200">
                      {quiz.title}
                    </p>
                    <p className="text-gray-400 text-sm">{quiz.category}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded-full bg-white/5 text-gray-300">
                      {quiz.difficulty}
                    </span>
                    <FiArrowRight className="text-gray-400 group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FiBookOpen className="text-4xl text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No quizzes created yet</p>
              <Link
                to="/create-quiz"
                className="text-blue-400 hover:text-blue-300 text-sm font-medium inline-block mt-2"
              >
                Create your first quiz →
              </Link>
            </div>
          )}
        </motion.div>

        {/* Recent Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="glass rounded-2xl p-6 border border-white/5"
        >
          <h3 className="text-xl font-bold text-white mb-4">Recent Results</h3>
          {recentResults.length > 0 ? (
            <div className="space-y-3">
              {recentResults.map((result, index) => (
                <Link
                  key={result._id}
                  to={`/results/${result._id}`}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all duration-200 group"
                >
                  <div>
                    <p className="text-white font-medium group-hover:text-blue-400 transition-colors duration-200">
                      {result.quiz?.title || 'Quiz'}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-sm font-bold ${getScoreColor(result.percentage)}`}>
                        {Math.round(result.percentage)}%
                      </span>
                      <span className="text-xs text-gray-500">
                        {result.correctAnswers}/{result.totalQuestions} correct
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">
                      {new Date(result.completedAt).toLocaleDateString()}
                    </span>
                    <FiArrowRight className="text-gray-400 group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FiTarget className="text-4xl text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No results yet</p>
              <p className="text-gray-500 text-sm mt-1">
                Take a quiz to see your results here
              </p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Achievements Preview */}
      {achievements.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-6 glass rounded-2xl p-6 border border-white/5"
        >
          <h3 className="text-xl font-bold text-white mb-4">Your Achievements</h3>
          <div className="flex flex-wrap gap-3">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10"
              >
                <FiAward className="text-yellow-400" />
                <span className="text-white text-sm font-medium">{achievement}</span>
                <FiCheckCircle className="text-green-400 text-sm" />
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Dashboard;