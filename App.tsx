
import React, { useState, useCallback, useEffect } from 'react';
import { Screen, QuizData } from './types';
import QuizGenerator from './components/QuizGenerator';
import QuizPlayer from './components/QuizPlayer';
import QuizResults from './components/QuizResults';
import Leaderboard from './components/Leaderboard';
import { generateQuiz } from './services/geminiService';
import Button from './components/common/Button';

// --- Theme Toggle Component ---
const ThemeToggle: React.FC = () => {
    const [isDarkMode, setIsDarkMode] = useState(() =>
        document.documentElement.classList.contains('dark')
    );

    const toggleTheme = () => {
        const newIsDarkMode = document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', newIsDarkMode ? 'dark' : 'light');
        setIsDarkMode(newIsDarkMode);
    };

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle theme"
        >
            {isDarkMode ? (
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
            )}
        </button>
    );
};


// --- Main App Component ---
const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>(Screen.GENERATOR);
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [currentTopic, setCurrentTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleQuizStart = useCallback(async (topic: string) => {
    setIsLoading(true);
    setError(null);
    setCurrentTopic(topic);
    const data = await generateQuiz(topic);
    if (data) {
      setQuizData(data);
      setUserAnswers([]);
      setScreen(Screen.PLAYER);
    } else {
      setError('Failed to generate the quiz. The AI might be busy. Please try again.');
      setScreen(Screen.GENERATOR);
    }
    setIsLoading(false);
  }, []);

  const handleQuizComplete = useCallback((answers: string[]) => {
    setUserAnswers(answers);
    setScreen(Screen.RESULTS);
  }, []);

  const handleRestart = useCallback(() => {
    setQuizData(null);
    setUserAnswers([]);
    setCurrentTopic('');
    setError(null);
    setScreen(Screen.GENERATOR);
  }, []);

  const handleViewLeaderboard = useCallback(() => {
    setScreen(Screen.LEADERBOARD);
  }, []);

  const renderScreen = () => {
    // Using key prop to force re-mount and trigger animation on screen change
    switch (screen) {
      case Screen.PLAYER:
        return quizData && <QuizPlayer key="player" quiz={quizData.quiz} topic={currentTopic} onQuizComplete={handleQuizComplete} />;
      case Screen.RESULTS:
        return quizData && <QuizResults key="results" quiz={quizData.quiz} userAnswers={userAnswers} topic={currentTopic} onRestart={handleRestart} onViewLeaderboard={handleViewLeaderboard} />;
      case Screen.LEADERBOARD:
        return <Leaderboard key="leaderboard" onBack={handleRestart} />;
      case Screen.GENERATOR:
      default:
        return <QuizGenerator key="generator" onQuizStart={handleQuizStart} isLoading={isLoading} />;
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      <header className="absolute top-0 left-0 w-full p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">AI Quiz Master</h1>
        <div className="flex items-center gap-4">
            {screen !== Screen.GENERATOR && (
                <Button variant="secondary" onClick={handleRestart} className="text-sm">New Quiz</Button>
            )}
            <ThemeToggle />
        </div>
      </header>
      <main className="w-full flex flex-col items-center justify-center">
        {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded-lg mb-4 max-w-2xl w-full text-center animate-fadeInUp">
                {error}
            </div>
        )}
        {renderScreen()}
      </main>
      <footer className="absolute bottom-4 text-gray-500 dark:text-gray-400 text-sm">
        Powered by Google Gemini
      </footer>
    </div>
  );
};

export default App;
