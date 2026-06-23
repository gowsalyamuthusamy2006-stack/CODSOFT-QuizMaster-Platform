import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters'],
    maxlength: [20, 'Username cannot exceed 20 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  stats: {
    totalQuizzes: { type: Number, default: 0 },
    quizzesTaken: { type: Number, default: 0 },
    averageScore: { type: Number, default: 0 },
    highestScore: { type: Number, default: 0 },
    totalCorrect: { type: Number, default: 0 },
    totalWrong: { type: Number, default: 0 }
  },
  achievements: [{
    type: String,
    enum: ['Beginner', 'Intermediate', 'Expert', 'Quiz Master']
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Update stats method
userSchema.methods.updateStats = async function(score, totalQuestions) {
  const percentage = (score / totalQuestions) * 100;
  
  this.stats.quizzesTaken += 1;
  this.stats.totalCorrect += score;
  this.stats.totalWrong += (totalQuestions - score);
  this.stats.averageScore = (this.stats.averageScore * (this.stats.quizzesTaken - 1) + percentage) / this.stats.quizzesTaken;
  this.stats.highestScore = Math.max(this.stats.highestScore, percentage);
  
  // Check for achievements
  if (percentage >= 100) {
    if (!this.achievements.includes('Quiz Master')) {
      this.achievements.push('Quiz Master');
    }
  } else if (percentage >= 80) {
    if (!this.achievements.includes('Expert')) {
      this.achievements.push('Expert');
    }
  } else if (percentage >= 60) {
    if (!this.achievements.includes('Intermediate')) {
      this.achievements.push('Intermediate');
    }
  } else if (percentage >= 40) {
    if (!this.achievements.includes('Beginner')) {
      this.achievements.push('Beginner');
    }
  }
  
  await this.save();
};

const User = mongoose.model('User', userSchema);
export default User;