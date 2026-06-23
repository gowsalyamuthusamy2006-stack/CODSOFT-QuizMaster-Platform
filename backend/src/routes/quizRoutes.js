import express from 'express';
import { body } from 'express-validator';
import {
  createQuiz,
  getQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz,
  getMyQuizzes,
  generateAIQuiz
} from '../controllers/quizController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Validation rules for quiz creation
const quizValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Quiz title is required')
    .isLength({ max: 100 })
    .withMessage('Title cannot exceed 100 characters'),
  body('category')
    .isIn(['Java', 'Python', 'HTML', 'CSS', 'JavaScript', 'General'])
    .withMessage('Invalid category'),
  body('difficulty')
    .optional()
    .isIn(['Easy', 'Medium', 'Hard'])
    .withMessage('Invalid difficulty'),
  body('questions')
    .isArray({ min: 1 })
    .withMessage('At least one question is required'),
  body('questions.*.question')
    .trim()
    .notEmpty()
    .withMessage('Question text is required'),
  body('questions.*.options')
    .isArray({ length: 4 })
    .withMessage('Exactly 4 options are required'),
  body('questions.*.correctAnswer')
    .isInt({ min: 0, max: 3 })
    .withMessage('Correct answer must be between 0 and 3')
];

// Public routes
router.get('/', getQuizzes);
router.get('/:id', getQuizById);

// Protected routes
router.post('/', protect, quizValidation, createQuiz);
router.put('/:id', protect, quizValidation, updateQuiz);
router.delete('/:id', protect, deleteQuiz);
router.get('/my-quizzes', protect, getMyQuizzes);
router.post('/generate-ai', protect, generateAIQuiz);

export default router;