import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { quizService } from '../services/quizService';
import Confetti from 'react-confetti';
import { 
  FiCheckCircle, 
  FiXCircle, 
  FiDownload, 
  FiShare2,
  FiBarChart2,
  FiClock,
  FiAward,
  FiHome,
  FiRotateCcw
} from 'react-icons/fi';

const ResultsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    fetchResult();
  }, [id]);

  const fetchResult = async () => {
    try {
      setLoading(true);
      const response = await quizService.getResultById(id);
      if (response.data.success) {
        setResult(response.data.result);
        if (response.data.result.percentage > 80) {
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 5000);
        }
      }
    } catch (error) {
      console.error('Error fetching result:', error);
      alert('Failed to load results');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return { label: 'A+', color: 'text-green-400' };
    if (percentage >= 80) return { label: 'A', color: 'text-blue-400' };
    if (percentage >= 70) return { label: 'B', color: 'text-cyan-400' };
    if (percentage >= 60) return { label: 'C', color: 'text-yellow-400' };
    if (percentage >= 50) return { label: 'D', color: 'text-orange-400' };
    return { label: 'F', color: 'text-red-400' };
  };

  const handleDownloadPDF = () => {
    const content = `
Quiz Results
--------------------
Score: ${result.correctAnswers}/${result.totalQuestions}
Percentage: ${Math.round(result.percentage)}%
Time Taken: ${Math.floor(result.timeTaken / 60)}m ${result.timeTaken % 60}s
Grade: ${getGrade(result.percentage).label}
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quiz-results-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = () => {
    const text = `I scored ${Math.round(result.percentage)}% on my quiz! Can you beat my score? #QuizVerseAI`;
    if (navigator.share) {
      navigator.share({
        title: 'My Quiz Results',
        text: text,
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Results copied to clipboard!');
    }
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

  if (!result) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">Results not found</p>
      </div>
    );
  }

  const grade = getGrade(result.percentage);

  return (
    <div className="min-h-screen py-8">
      {showConfetti && <Confetti numberOfPieces={200} recycle={false} />}
      
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">
            Quiz Complete!
          </h1>
          <p className="text-gray-400">Here's how you performed</p>
        </motion.div>

        {/* Score Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass rounded-2xl p-8 border border-white/5 text-center mb-8"
        >
          <div className="relative inline-block">
            <div className="w-40 h-40 rounded-full border-8 border-white/10 flex items-center justify-center relative">
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle
                  cx="50%"
                  cy="50%"
                  r="45%"
                  className="stroke-white/10"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="50%"
                  cy="50%"
                  r="45%"
                  className="stroke-blue-500"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 45 * result.percentage / 100} ${2 * Math.PI * 45}`}
                  strokeLinecap="round"
                />
              </svg>
              <div>
                <span className="text-4xl font-bold text-white">
                  {Math.round(result.percentage)}%
                </span>
                <p className="text-sm text-gray-400">Score</p>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <div className={`text-3xl font-bold ${grade.color}`}>
              Grade: {grade.label}
            </div>
            <p className="text-gray-400 mt-2">
              {result.correctAnswers} correct out of {result.totalQuestions} questions
            </p>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="glass rounded-xl p-4 border border-white/5 text-center"
          >
            <div className="flex items-center justify-center mb-2">
              <FiCheckCircle className="text-green-400 text-2xl" />
            </div>
            <p className="text-2xl font-bold text-white">{result.correctAnswers}</p>
            <p className="text-sm text-gray-400">Correct</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="glass rounded-xl p-4 border border-white/5 text-center"
          >
            <div className="flex items-center justify-center mb-2">
              <FiXCircle className="text-red-400 text-2xl" />
            </div>
            <p className="text-2xl font-bold text-white">{result.wrongAnswers}</p>
            <p className="text-sm text-gray-400">Wrong</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="glass rounded-xl p-4 border border-white/5 text-center"
          >
            <div className="flex items-center justify-center mb-2">
              <FiClock className="text-blue-400 text-2xl" />
            </div>
            <p className="text-2xl font-bold text-white">
              {Math.floor(result.timeTaken / 60)}m {result.timeTaken % 60}s
            </p>
            <p className="text-sm text-gray-400">Time Taken</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            className="glass rounded-xl p-4 border border-white/5 text-center"
          >
            <div className="flex items-center justify-center mb-2">
              <FiBarChart2 className="text-purple-400 text-2xl" />
            </div>
            <p className="text-2xl font-bold text-white">
              {result.percentage >= 80 ? 'Excellent!' : result.percentage >= 60 ? 'Good!' : 'Keep Learning!'}
            </p>
            <p className="text-sm text-gray-400">Performance</p>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={handleDownloadPDF}
            className="px-6 py-3 rounded-xl glass border border-white/10 text-white hover:bg-white/5 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <FiDownload />
            Download Results
          </button>
          <button
            onClick={handleShare}
            className="px-6 py-3 rounded-xl glass border border-white/10 text-white hover:bg-white/5 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <FiShare2 />
            Share Results
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <FiHome />
            Dashboard
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default ResultsPage;