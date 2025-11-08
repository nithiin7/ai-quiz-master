
import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import { getFeedback } from '../services/geminiService';
import Loader from './common/Loader';

interface QuizResultsProps {
  quiz: QuizQuestion[];
  userAnswers: string[];
  topic: string;
  onRestart: () => void;
  onViewLeaderboard: () => void;
}

const QuizResults: React.FC<QuizResultsProps> = ({ quiz, userAnswers, topic, onRestart, onViewLeaderboard }) => {
  const [feedback, setFeedback] = useState('');
  const [isLoadingFeedback, setIsLoadingFeedback] = useState(true);

  const score = quiz.reduce((acc, question, index) => {
    return acc + (question.correctAnswer === userAnswers[index] ? 1 : 0);
  }, 0);

  const percentage = Math.round((score / quiz.length) * 100);

  useEffect(() => {
    const fetchFeedback = async () => {
      setIsLoadingFeedback(true);
      const generatedFeedback = await getFeedback(topic, score, quiz.length);
      setFeedback(generatedFeedback);
      setIsLoadingFeedback(false);
    };
    fetchFeedback();
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic, score, quiz.length]);


  return (
    <Card className="p-8 md:p-12 w-full max-w-3xl text-gray-900 dark:text-white text-center">
      <h2 className="text-3xl font-bold mb-2">Quiz Complete!</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-6">You tackled the topic: <span className="font-semibold">{topic}</span></p>

      <div className="mb-8">
        <div className="text-6xl font-bold text-blue-600 dark:text-cyan-400 mb-2">{percentage}%</div>
        <p className="text-xl">You answered <span className="font-bold">{score}</span> out of <span className="font-bold">{quiz.length}</span> questions correctly.</p>
      </div>

      <Card className="bg-gray-100 dark:bg-gray-900/50 p-6 mb-8 text-left">
          <h3 className="text-xl font-semibold mb-3">AI Feedback</h3>
          {isLoadingFeedback ? (
            <Loader text="Analyzing your results..." />
          ) : (
            <p className="text-gray-600 dark:text-gray-300">{feedback}</p>
          )}
      </Card>
      
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Button onClick={onRestart} variant="primary">Play Again</Button>
        <Button onClick={onViewLeaderboard} variant="secondary">View Leaderboard</Button>
      </div>
    </Card>
  );
};

export default QuizResults;
