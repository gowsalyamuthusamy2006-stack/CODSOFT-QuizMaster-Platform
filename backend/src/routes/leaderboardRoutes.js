import express from 'express';
import {
  getLeaderboard,
  getUserRank
} from '../controllers/leaderboardController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getLeaderboard);

// Protected routes
router.get('/rank', protect, getUserRank);

export default router;