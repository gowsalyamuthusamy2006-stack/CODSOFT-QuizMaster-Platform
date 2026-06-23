import User from '../models/User.js';
import Result from '../models/Result.js';

// @desc    Get leaderboard
// @route   GET /api/leaderboard
// @access  Public
export const getLeaderboard = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    // Get top scorers based on average score
    const topScorers = await User.find({
      'stats.quizzesTaken': { $gt: 0 }
    })
    .select('username stats achievements')
    .sort({ 'stats.averageScore': -1 })
    .limit(parseInt(limit));

    // Get highest accuracy users
    const highestAccuracy = await User.find({
      'stats.quizzesTaken': { $gt: 0 }
    })
    .select('username stats achievements')
    .sort({ 'stats.totalCorrect': -1 })
    .limit(parseInt(limit));

    // Get recent winners (users who completed quizzes recently)
    const recentWinners = await Result.aggregate([
      {
        $group: {
          _id: '$user',
          lastResult: { $max: '$completedAt' },
          averageScore: { $avg: '$percentage' }
        }
      },
      {
        $sort: { lastResult: -1 }
      },
      {
        $limit: parseInt(limit)
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user'
        }
      },
      {
        $unwind: '$user'
      },
      {
        $project: {
          username: '$user.username',
          averageScore: 1,
          lastResult: 1
        }
      }
    ]);

    res.json({
      success: true,
      leaderboard: {
        topScorers: topScorers.map(user => ({
          username: user.username,
          averageScore: Math.round(user.stats.averageScore * 100) / 100,
          quizzesTaken: user.stats.quizzesTaken,
          achievements: user.achievements,
          highestScore: user.stats.highestScore
        })),
        highestAccuracy: highestAccuracy.map(user => ({
          username: user.username,
          totalCorrect: user.stats.totalCorrect,
          totalWrong: user.stats.totalWrong,
          accuracy: user.stats.totalCorrect + user.stats.totalWrong > 0
            ? Math.round((user.stats.totalCorrect / (user.stats.totalCorrect + user.stats.totalWrong)) * 100)
            : 0,
          achievements: user.achievements
        })),
        recentWinners: recentWinners.map(item => ({
          username: item.username,
          averageScore: Math.round(item.averageScore * 100) / 100,
          completedAt: item.lastResult
        }))
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user rank
// @route   GET /api/leaderboard/rank
// @access  Private
export const getUserRank = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (user.stats.quizzesTaken === 0) {
      return res.json({
        success: true,
        rank: 'No quizzes taken yet'
      });
    }

    // Calculate user rank based on average score
    const users = await User.find({
      'stats.quizzesTaken': { $gt: 0 }
    })
    .select('stats.averageScore')
    .sort({ 'stats.averageScore': -1 });

    const rank = users.findIndex(u => u._id.toString() === req.user.id) + 1;
    const totalUsers = users.length;

    res.json({
      success: true,
      rank: {
        position: rank,
        totalUsers,
        topPercentile: Math.round((rank / totalUsers) * 100)
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};