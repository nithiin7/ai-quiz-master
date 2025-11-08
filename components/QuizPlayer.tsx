
import React, { useState, useEffect, useCallback } from 'react';
import { QuizQuestion } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import { QUIZ_TIMER_DURATION } from '../constants';

interface QuizPlayerProps {
  quiz: QuizQuestion[];
  topic: string;
  onQuizComplete: (answers: string[]) => void;
}

const QuizPlayer: React.FC<QuizPlayerProps> = ({ quiz, topic, onQuizComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [timer, setTimer] = useState(QUIZ_TIMER_DURATION);
  const [isAnswered, setIsAnswered] = useState(false);

  const currentQuestion = quiz[currentQuestionIndex];
  
  const handleNextQuestion = useCallback(() => {
    setUserAnswers(prev => [...prev, selectedAnswer || '']);
    setIsAnswered(false);
    setSelectedAnswer(null);

    if (currentQuestionIndex < quiz.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setTimer(QUIZ_TIMER_DURATION);
    } else {
      onQuizComplete([...userAnswers, selectedAnswer || '']);
    }
  }, [currentQuestionIndex, onQuizComplete, quiz.length, selectedAnswer, userAnswers]);


  useEffect(() => {
    if (isAnswered) return;

    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(t => t - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      handleNextQuestion();
    }
  }, [timer, isAnswered, handleNextQuestion]);

  const handleAnswerSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
    setIsAnswered(true);
  };

  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 hover:scale-105 transform transition-transform';
    }
    if (option === currentQuestion.correctAnswer) {
      return 'bg-green-100 dark:bg-green-900/50 border-green-500 text-green-800 dark:text-green-300';
    }
    if (option === selectedAnswer) {
      return 'bg-red-100 dark:bg-red-900/50 border-red-500 text-red-800 dark:text-red-300';
    }
    return 'border-gray-300 dark:border-gray-600 opacity-60';
  };
  
  const progressPercentage = ((currentQuestionIndex + 1) / quiz.length) * 100;
  const timerPercentage = (timer / QUIZ_TIMER_DURATION) * 100;

  return (
    <Card className="p-6 md:p-10 w-full max-w-3xl text-gray-900 dark:text-white">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2 text-gray-600 dark:text-gray-300">
          <p className="font-medium">Topic: {topic}</p>
          <p className="font-bold text-lg">{timer}s</p>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div className="bg-blue-600 dark:bg-cyan-400 h-2.5 rounded-full" style={{ width: `${timerPercentage}%`, transition: 'width 0.5s linear' }}></div>
        </div>
      </div>
      
      <div className="mb-8">
        <p className="text-gray-600 dark:text-gray-300 mb-2">Question {currentQuestionIndex + 1} of {quiz.length}</p>
        <h3 className="text-xl md:text-2xl font-semibold">{currentQuestion.question}</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerSelect(option)}
            disabled={isAnswered}
            className={`p-4 rounded-lg border text-left transition-all duration-300 ${getButtonClass(option)}`}
          >
            {option}
          </button>
        ))}
      </div>

      {isAnswered && (
        <div className="bg-gray-100 dark:bg-gray-900/50 p-4 rounded-lg mb-6 animate-fade-in">
          <h4 className="font-bold text-lg mb-2">Explanation</h4>
          <p className="text-gray-600 dark:text-gray-300">{currentQuestion.explanation}</p>
        </div>
      )}
      
      <div className="flex justify-end">
        {isAnswered && (
          <Button onClick={handleNextQuestion}>
            {currentQuestionIndex < quiz.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </Button>
        )}
      </div>

       <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-8">
            <div className="bg-gray-800 dark:bg-white h-1.5 rounded-full" style={{ width: `${progressPercentage}%`, transition: 'width 0.5s ease-in-out' }}></div>
        </div>
    </Card>
  );
};

export default QuizPlayer;
