import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { quizService } from '../services/quizService';
import { 
  FiPlus, 
  FiTrash2, 
  FiSave, 
  FiX, 
  FiCheck,
  FiArrowLeft,
  FiLoader
} from 'react-icons/fi';

const CreateQuizPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [quiz, setQuiz] = useState({
    title: '',
    description: '',
    category: 'General',
    difficulty: 'Medium',
    questions: [
      {
        id: 1,
        question: '',
        options: ['', '', '', ''],
        correctAnswer: 0
      }
    ]
  });

  const categories = ['Java', 'Python', 'HTML', 'CSS', 'JavaScript', 'General'];
  const difficulties = ['Easy', 'Medium', 'Hard'];

  const addQuestion = () => {
    setQuiz({
      ...quiz,
      questions: [
        ...quiz.questions,
        {
          id: quiz.questions.length + 1,
          question: '',
          options: ['', '', '', ''],
          correctAnswer: 0
        }
      ]
    });
  };

  const removeQuestion = (id) => {
    if (quiz.questions.length === 1) {
      return;
    }
    setQuiz({
      ...quiz,
      questions: quiz.questions.filter(q => q.id !== id)
    });
  };

  const updateQuestion = (id, field, value) => {
    setQuiz({
      ...quiz,
      questions: quiz.questions.map(q => 
        q.id === id ? { ...q, [field]: value } : q
      )
    });
  };

  const updateOption = (questionId, optionIndex, value) => {
    setQuiz({
      ...quiz,
      questions: quiz.questions.map(q =>
        q.id === questionId
          ? {
              ...q,
              options: q.options.map((opt, idx) =>
                idx === optionIndex ? value : opt
              )
            }
          : q
      )
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!quiz.title.trim()) {
      alert('Please enter a quiz title');
      return;
    }

    if (quiz.questions.some(q => !q.question.trim())) {
      alert('Please fill in all questions');
      return;
    }

    if (quiz.questions.some(q => q.options.some(opt => !opt.trim()))) {
      alert('Please fill in all options');
      return;
    }

    setSaving(true);
    try {
      const quizData = {
        ...quiz,
        questions: quiz.questions.map(q => ({
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer
        }))
      };

      const response = await quizService.createQuiz(quizData);
      
      if (response.data.success) {
        navigate(`/take-quiz/${response.data.quiz._id}`);
      }
    } catch (error) {
      console.error('Error creating quiz:', error);
      alert(error.response?.data?.message || 'Failed to create quiz');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-8"
        >
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 rounded-lg hover:bg-white/5 transition-colors duration-200"
          >
            <FiArrowLeft className="text-xl text-gray-400" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white">Create New Quiz</h1>
            <p className="text-gray-400">Build your custom quiz with questions and answers</p>
          </div>
        </motion.div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass rounded-2xl p-6 border border-white/5 mb-6"
          >
            {/* Title */}
            <div className="mb-4">
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Quiz Title *
              </label>
              <input
                type="text"
                value={quiz.title}
                onChange={(e) => setQuiz({ ...quiz, title: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 outline-none"
                placeholder="Enter quiz title"
              />
            </div>

            {/* Description */}
            <div className="mb-4">
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Description
              </label>
              <textarea
                value={quiz.description}
                onChange={(e) => setQuiz({ ...quiz, description: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 outline-none resize-none"
                rows="3"
                placeholder="Enter quiz description"
              />
            </div>

            {/* Category & Difficulty */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Category *
                </label>
                <select
                  value={quiz.category}
                  onChange={(e) => setQuiz({ ...quiz, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 outline-none"
                  style={{ color: 'white' }}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat} className="text-white bg-gray-800">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Difficulty *
                </label>
                <select
                  value={quiz.difficulty}
                  onChange={(e) => setQuiz({ ...quiz, difficulty: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 outline-none"
                  style={{ color: 'white' }}
                >
                  {difficulties.map(diff => (
                    <option key={diff} value={diff} className="text-white bg-gray-800">
                      {diff}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>

          {/* Questions */}
          {quiz.questions.map((question, index) => (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="glass rounded-2xl p-6 border border-white/5 mb-4"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">
                  Question {index + 1}
                </h3>
                {quiz.questions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeQuestion(question.id)}
                    className="p-2 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-200"
                  >
                    <FiTrash2 />
                  </button>
                )}
              </div>

              {/* Question Text */}
              <div className="mb-4">
                <input
                  type="text"
                  value={question.question}
                  onChange={(e) => updateQuestion(question.id, 'question', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 outline-none"
                  placeholder="Enter question"
                />
              </div>

              {/* Options */}
              <div className="space-y-3">
                {question.options.map((option, optIndex) => (
                  <div key={optIndex} className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => updateQuestion(question.id, 'correctAnswer', optIndex)}
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                        question.correctAnswer === optIndex
                          ? 'border-green-500 bg-green-500'
                          : 'border-gray-500 hover:border-gray-400'
                      }`}
                    >
                      {question.correctAnswer === optIndex && (
                        <FiCheck className="text-white text-sm" />
                      )}
                    </button>
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => updateOption(question.id, optIndex, e.target.value)}
                      className={`flex-1 px-4 py-2 rounded-lg bg-white/5 border ${
                        question.correctAnswer === optIndex
                          ? 'border-green-500/50'
                          : 'border-white/10'
                      } text-white placeholder-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 outline-none`}
                      placeholder={`Option ${optIndex + 1}`}
                    />
                    {question.correctAnswer === optIndex && (
                      <span className="text-green-400 text-xs font-medium">Correct</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Add Question Button */}
          <button
            type="button"
            onClick={addQuestion}
            className="w-full py-4 rounded-xl border-2 border-dashed border-white/10 hover:border-blue-500/50 text-gray-400 hover:text-blue-400 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <FiPlus />
            Add Question
          </button>

          {/* Submit Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <FiLoader className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <FiSave />
                  Create Quiz
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="flex-1 py-3 px-6 rounded-xl glass border border-white/10 text-white font-semibold hover:bg-white/5 transition-all duration-300"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateQuizPage;