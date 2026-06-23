import { useState, useEffect } from 'react';
import { quizService } from '../services/quizService';

export const useQuiz = (quizId) => {
  const [loading, setLoading] = useState(true);
  const [quiz, setQuiz] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (quizId) {
      fetchQuiz();
    }
  }, [quizId]);

  const fetchQuiz = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await quizService.getQuizById(quizId);
      if (response.data.success) {
        setQuiz(response.data.quiz);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch quiz');
      console.error('Error fetching quiz:', err);
    } finally {
      setLoading(false);
    }
  };

  const submitAnswers = async (answers, timeTaken) => {
    try {
      const response = await quizService.submitResult({
        quizId,
        answers,
        timeTaken
      });
      return response.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Failed to submit quiz');
    }
  };

  return { quiz, loading, error, submitAnswers, refetch: fetchQuiz };
};