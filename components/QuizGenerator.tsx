
import React, { useState } from 'react';
import Card from './common/Card';
import Button from './common/Button';
import { SUGGESTED_TOPICS } from '../constants';
import Loader from './common/Loader';

interface QuizGeneratorProps {
  onQuizStart: (topic: string) => void;
  isLoading: boolean;
}

const QuizGenerator: React.FC<QuizGeneratorProps> = ({ onQuizStart, isLoading }) => {
  const [topic, setTopic] = useState('');

  const handleGenerate = () => {
    if (topic.trim()) {
      onQuizStart(topic.trim());
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setTopic(suggestion);
    onQuizStart(suggestion);
  };

  if (isLoading) {
    return (
        <Card className="p-8 text-center">
            <Loader text="Your custom quiz is being created by AI..."/>
        </Card>
    );
  }

  return (
    <Card className="p-8 md:p-12 w-full max-w-2xl">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Quiz Master AI</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8">Enter any topic to generate a quiz.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
          placeholder="e.g., 'The Roman Empire'"
          className="w-full bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-800 dark:focus:ring-white/50"
        />
        <Button onClick={handleGenerate} disabled={!topic.trim()}>
          Generate
        </Button>
      </div>

      <div>
        <p className="text-gray-600 dark:text-gray-300 text-center mb-4">Or try one of these:</p>
        <div className="flex flex-wrap justify-center gap-3">
          {SUGGESTED_TOPICS.map((suggestion) => (
            <Button
              key={suggestion}
              variant="secondary"
              onClick={() => handleSuggestionClick(suggestion)}
              className="text-sm"
            >
              {suggestion}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default QuizGenerator;
