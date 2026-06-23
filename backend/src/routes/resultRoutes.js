import express from 'express';
import { body } from 'express-validator';
import {
  submitResult,
  getMyResults,
  getResultById,
  getQuizStats
} from '../controllers/resultController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Validation rules for result submission
const resultValidation = [
  body('quizId')
    .notEmpty()
    .withMessage('Quiz ID is required'),
  body('answers')
    .isArray()
    .withMessage('Answers must be an array'),
  body('timeTaken')
    .isInt({ min: 0 })
    .withMessage('Time taken must be a positive number')
];

// Protected routes
router.post('/', protect, resultValidation, submitResult);
router.get('/my-results', protect, getMyResults);
router.get('/:id', protect, getResultById);
router.get('/quiz/:quizId/stats', protect, getQuizStats);

export default router;