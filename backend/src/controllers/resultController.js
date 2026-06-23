import Result from '../models/Result.js';
import Quiz from '../models/Quiz.js';
import User from '../models/User.js';

// @desc    Submit quiz result
// @route   POST /api/results
// @access  Private
export const submitResult = async (req, res) => {
  try {
    const { quizId, answers, timeTaken } = req.body;

    // Get quiz
    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    // Calculate score
    let correctAnswers = 0;
    let wrongAnswers = 0;
    const processedAnswers = [];

    quiz.questions.forEach((question, index) => {
      const userAnswer = answers[index];
      const isCorrect = userAnswer !== undefined && userAnswer === question.correctAnswer;
      
      if (userAnswer !== undefined) {
        processedAnswers.push({
          questionId: question._id,
          selectedOption: userAnswer,
          isCorrect
        });
        
        if (isCorrect) {
          correctAnswers++;
        } else {
          wrongAnswers++;
        }
      }
    });

    const totalQuestions = quiz.questions.length;
    const score = correctAnswers;
    const percentage = (score / totalQuestions) * 100;

    // Save result
    const result = await Result.create({
      user: req.user.id,
      quiz: quizId,
      answers: processedAnswers,
      score,
      totalQuestions,
      correctAnswers,
      wrongAnswers,
      percentage,
      timeTaken
    });

    // Update quiz attempts
    await Quiz.findByIdAndUpdate(quizId, {
      $inc: { totalAttempts: 1 }
    });

    // Update user stats
    const user = await User.findById(req.user.id);
    await user.updateStats(score, totalQuestions);

    res.status(201).json({
      success: true,
      result: {
        id: result._id,
        score,
        totalQuestions,
        correctAnswers,
        wrongAnswers,
        percentage,
        timeTaken,
        completedAt: result.completedAt
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user results
// @route   GET /api/results/my-results
// @access  Private
export const getMyResults = async (req, res) => {
  try {
    const results = await Result.find({ user: req.user.id })
      .populate('quiz', 'title category')
      .sort({ completedAt: -1 });

    res.json({
      success: true,
      results
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get result by ID
// @route   GET /api/results/:id
// @access  Private
export const getResultById = async (req, res) => {
  try {
    const result = await Result.findById(req.params.id)
      .populate('quiz', 'title category questions')
      .populate('user', 'username');

    if (!result) {
      return res.status(404).json({ message: 'Result not found' });
    }

    // Check if user owns this result
    if (result.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this result' });
    }

    res.json({
      success: true,
      result
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get quiz statistics
// @route   GET /api/results/quiz/:quizId/stats
// @access  Private
export const getQuizStats = async (req, res) => {
  try {
    const { quizId } = req.params;

    const results = await Result.find({ quiz: quizId });
    
    if (results.length === 0) {
      return res.json({
        success: true,
        stats: {
          totalAttempts: 0,
          averageScore: 0,
          highestScore: 0,
          lowestScore: 0,
          totalParticipants: 0
        }
      });
    }

    const scores = results.map(r => r.percentage);
    const averageScore = scores.reduce((a, b) => a + b, 0) / scores.length;

    res.json({
      success: true,
      stats: {
        totalAttempts: results.length,
        averageScore: Math.round(averageScore * 100) / 100,
        highestScore: Math.max(...scores),
        lowestScore: Math.min(...scores),
        totalParticipants: new Set(results.map(r => r.user.toString())).size
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};