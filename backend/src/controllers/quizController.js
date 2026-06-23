import Quiz from '../models/Quiz.js';
import User from '../models/User.js';
import { validationResult } from 'express-validator';

// @desc    Create a new quiz
// @route   POST /api/quizzes
// @access  Private
export const createQuiz = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, category, difficulty, questions, timeLimit } = req.body;

    // Validate questions
    if (!questions || questions.length === 0) {
      return res.status(400).json({ message: 'At least one question is required' });
    }

    const quiz = await Quiz.create({
      title,
      description,
      category,
      difficulty,
      questions,
      timeLimit,
      createdBy: req.user.id
    });

    // Update user's total quizzes
    await User.findByIdAndUpdate(req.user.id, {
      $inc: { 'stats.totalQuizzes': 1 }
    });

    res.status(201).json({
      success: true,
      quiz
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all quizzes
// @route   GET /api/quizzes
// @access  Public
export const getQuizzes = async (req, res) => {
  try {
    const { category, difficulty, search, page = 1, limit = 10 } = req.query;
    
    const query = { isActive: true };
    
    if (category) query.category = category;
    if (difficulty) query.difficulty = difficulty;
    if (search) {
      query.$text = { $search: search };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const quizzes = await Quiz.find(query)
      .populate('createdBy', 'username')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Quiz.countDocuments(query);

    res.json({
      success: true,
      quizzes,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single quiz
// @route   GET /api/quizzes/:id
// @access  Public
export const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)
      .populate('createdBy', 'username');

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    res.json({
      success: true,
      quiz
    });
  } catch (error) {
    console.error(error);
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid quiz ID' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update quiz
// @route   PUT /api/quizzes/:id
// @access  Private
export const updateQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    // Check if user owns the quiz
    if (quiz.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this quiz' });
    }

    const updatedQuiz = await Quiz.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      quiz: updatedQuiz
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete quiz
// @route   DELETE /api/quizzes/:id
// @access  Private
export const deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    // Check if user owns the quiz
    if (quiz.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this quiz' });
    }

    await quiz.deleteOne();

    res.json({
      success: true,
      message: 'Quiz deleted successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get my quizzes
// @route   GET /api/quizzes/my-quizzes
// @access  Private
export const getMyQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ createdBy: req.user.id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      quizzes
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Generate AI Quiz (Demo)
// @route   POST /api/quizzes/generate-ai
// @access  Private
export const generateAIQuiz = async (req, res) => {
  try {
    const { category } = req.body;
    
    // Predefined questions for each category (Demo)
    const questionBank = {
      'Java': [
        {
          question: 'Which of the following is not a Java feature?',
          options: ['Object-oriented', 'Platform independent', 'Multiple inheritance', 'Automatic garbage collection'],
          correctAnswer: 2,
          explanation: 'Java supports single inheritance through classes, but multiple inheritance is achieved through interfaces.'
        },
        {
          question: 'What is the default value of a boolean variable in Java?',
          options: ['true', 'false', '0', 'null'],
          correctAnswer: 1,
          explanation: 'The default value of a boolean variable in Java is false.'
        }
      ],
      'Python': [
        {
          question: 'What is the correct way to create a function in Python?',
          options: ['def function_name():', 'create function_name():', 'function function_name():', 'define function_name():'],
          correctAnswer: 0,
          explanation: 'In Python, functions are defined using the "def" keyword followed by the function name and parentheses.'
        }
      ],
      'HTML': [
        {
          question: 'Which tag is used to create a hyperlink in HTML?',
          options: ['<link>', '<a>', '<href>', '<url>'],
          correctAnswer: 1,
          explanation: 'The <a> tag (anchor tag) is used to create hyperlinks in HTML.'
        }
      ],
      'CSS': [
        {
          question: 'Which CSS property is used to change the background color?',
          options: ['color', 'background-color', 'bgcolor', 'background'],
          correctAnswer: 1,
          explanation: 'The background-color property is used to change the background color of an element.'
        }
      ],
      'JavaScript': [
        {
          question: 'Which method is used to add an element at the end of an array?',
          options: ['push()', 'pop()', 'unshift()', 'append()'],
          correctAnswer: 0,
          explanation: 'The push() method adds one or more elements to the end of an array and returns the new length.'
        }
      ]
    };

    // Get questions for the selected category or use general ones
    let questions = questionBank[category] || questionBank['JavaScript'];
    
    // Add more questions to make it interesting
    const extraQuestions = [
      {
        question: 'What does CSS stand for?',
        options: ['Cascading Style Sheets', 'Creative Style Sheets', 'Computer Style Sheets', 'Colorful Style Sheets'],
        correctAnswer: 0,
        explanation: 'CSS stands for Cascading Style Sheets.'
      },
      {
        question: 'Which company developed JavaScript?',
        options: ['Microsoft', 'Netscape', 'Google', 'Apple'],
        correctAnswer: 1,
        explanation: 'JavaScript was developed by Netscape in 1995.'
      }
    ];

    // If category exists, add extra questions
    questions = [...questions, ...extraQuestions];

    // Create quiz
    const quiz = await Quiz.create({
      title: `${category} Quiz (AI Generated)`,
      description: `Test your ${category} knowledge with this AI-generated quiz`,
      category: category || 'General',
      difficulty: 'Medium',
      questions,
      createdBy: req.user.id,
      timeLimit: 15
    });

    res.status(201).json({
      success: true,
      quiz
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};