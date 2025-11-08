
import React from 'react';
import Card from './common/Card';
import Button from './common/Button';
import { MOCK_LEADERBOARD } from '../constants';

interface LeaderboardProps {
  onBack: () => void;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ onBack }) => {
  return (
    <Card className="p-8 md:p-10 w-full max-w-2xl text-gray-900 dark:text-white">
      <h2 className="text-3xl font-bold text-center mb-8">Global Leaderboard</h2>
      
      <div className="space-y-4">
        {MOCK_LEADERBOARD.map((entry, index) => (
          <div key={index} className="flex items-center justify-between bg-gray-100 dark:bg-gray-700/50 p-4 rounded-lg">
            <div className="flex items-center space-x-4">
              <span className="text-xl font-bold w-8 text-center text-blue-600 dark:text-cyan-400">{index + 1}</span>
              <div>
                <p className="font-semibold">{entry.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{entry.topic}</p>
              </div>
            </div>
            <p className="text-xl font-bold">{entry.score} / 5</p>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <Button onClick={onBack} variant="secondary">Back to Quiz</Button>
      </div>
    </Card>
  );
};

export default Leaderboard;
