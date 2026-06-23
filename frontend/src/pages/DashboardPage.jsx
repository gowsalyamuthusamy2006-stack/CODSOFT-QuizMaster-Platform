import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { quizService } from '../services/quizService';
import { 
  FiBookOpen, 
  FiTrendingUp, 
  FiAward, 
  FiTarget,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiBarChart2,
  FiPlus,
  FiArrowRight,
  FiSearch,
  FiFilter
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';

const DashboardPage = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalQuizzes: 0,
    quizzesTaken: 0,
    averageScore: 0,
    highestScore: 0
  });
  const [recentQuizzes, setRecentQuizzes] = useState([]);
  const [allQuizzes, setAllQuizzes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [achievements, setAchievements] = useState([]);

  const categories = ['All', 'Java', 'Python', 'HTML', 'CSS', 'JavaScript', 'General'];

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      if (user?.stats) {
        setStats({
          totalQuizzes: user.stats.totalQuizzes || 0,
          quizzesTaken: user.stats.quizzesTaken || 0,
          averageScore: user.stats.averageScore || 0,
          highestScore: user.stats.highestScore || 0
        });
      }

      const response = await quizService.getQuizzes({ limit: 20 });
      if (response.data.success) {
        setAllQuizzes(response.data.quizzes);
        setRecentQuizzes(response.data.quizzes.slice(0, 5));
      }

      if (user?.achievements) {
        setAchievements(user.achievements);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredQuizzes = allQuizzes.filter(quiz => {
    const matchesSearch = quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          quiz.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || quiz.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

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

  const achievementColors = {
    'Beginner': 'from-green-500 to-green-400',
    'Intermediate': 'from-blue-500 to-blue-400',
    'Expert': 'from-purple-500 to-purple-400',
    'Quiz Master': 'from-yellow-500 to-yellow-400'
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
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
            transition={{ duration: 0.5, delay: 0.4 }}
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

        <Link to="/achievements">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="glass rounded-2xl p-6 border border-white/5 hover:border-yellow-500/50 transition-all duration-300 card-hover cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-400">
                <FiAward className="text-white text-2xl" />
              </div>
              <div>
                <h3 className="font-semibold text-white group-hover:text-yellow-400 transition-colors duration-300">
                  View Achievements
                </h3>
                <p className="text-gray-400 text-sm">Track your badges</p>
              </div>
              <FiArrowRight className="ml-auto text-gray-400 group-hover:text-yellow-400 group-hover:translate-x-1 transition-all duration-300" />
            </div>
          </motion.div>
        </Link>
      </div>

      {/* Recent Quizzes & Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Recent Quizzes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="glass rounded-2xl p-6 border border-white/5"
        >
          <h3 className="text-xl font-bold text-white mb-4">Recent Quizzes</h3>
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
              <p className="text-gray-400">No quizzes available</p>
              <Link
                to="/create-quiz"
                className="text-blue-400 hover:text-blue-300 text-sm font-medium inline-block mt-2"
              >
                Create your first quiz →
              </Link>
            </div>
          )}
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="glass rounded-2xl p-6 border border-white/5"
        >
          <h3 className="text-xl font-bold text-white mb-4">Your Achievements</h3>
          {achievements.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 text-center"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${achievementColors[achievement] || 'from-gray-500 to-gray-400'} mx-auto mb-2 flex items-center justify-center`}>
                    <FiAward className="text-white text-2xl" />
                  </div>
                  <p className="text-white text-sm font-medium">{achievement}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FiAward className="text-4xl text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No achievements yet</p>
              <p className="text-gray-500 text-sm mt-1">
                Complete quizzes to earn badges
              </p>
            </div>
          )}
        </motion.div>
      </div>

      {/* All Quizzes Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="glass rounded-2xl p-6 border border-white/5"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <h3 className="text-xl font-bold text-white">All Quizzes</h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search quizzes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 outline-none"
              />
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 outline-none"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredQuizzes.length > 0 ? (
            filteredQuizzes.map((quiz, index) => (
              <motion.div
                key={quiz._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="glass rounded-xl p-4 border border-white/5 hover:border-blue-500/30 transition-all duration-300 card-hover"
              >
                <Link to={`/take-quiz/${quiz._id}`} className="block">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-white font-semibold hover:text-blue-400 transition-colors duration-200">
                        {quiz.title}
                      </h4>
                      <p className="text-gray-400 text-sm mt-1 line-clamp-2">
                        {quiz.description || 'No description'}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-400">
                          {quiz.category}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          quiz.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                          quiz.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {quiz.difficulty}
                        </span>
                        <span className="text-xs text-gray-500">
                          {quiz.questions?.length || 0} questions
                        </span>
                      </div>
                    </div>
                    <FiArrowRight className="text-gray-400 group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-300 mt-2" />
                  </div>
                </Link>
              </motion.div>
            ))
          ) : (
            <div className="col-span-2 text-center py-8">
              <p className="text-gray-400">No quizzes found</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardPage;