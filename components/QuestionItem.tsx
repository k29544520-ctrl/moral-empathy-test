import React from 'react';
import type { Question } from '../types';
import { LIKERT_SCALE } from '../constants';

interface QuestionItemProps {
  question: Question;
  index: number;
  answer: number | undefined;
  onAnswerChange: (questionId: number, score: number) => void;
}

export const QuestionItem: React.FC<QuestionItemProps> = ({ question, index, answer, onAnswerChange }) => {
  const inputName = `question-${question.id}`;

  return (
    <div 
      className="p-5 sm:p-6 bg-white/60 border border-purple-100 rounded-2xl shadow-sm transition-all duration-300 hover:shadow-lg hover:border-purple-200"
    >
      <p id={`question-text-${question.id}`} className="text-lg sm:text-xl font-semibold text-gray-800 mb-5">
        <span className="text-purple-600 font-bold mr-2">Q{index + 1}.</span>
        {question.text}
      </p>
      
      <div role="radiogroup" aria-labelledby={`question-text-${question.id}`} className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0 sm:space-x-2">
        <span className="text-xs text-gray-500 text-center hidden sm:block sm:w-1/5">{LIKERT_SCALE[0].label}</span>
        
        <div className="flex justify-center items-center w-full sm:w-3/5 space-x-2">
          {LIKERT_SCALE.map(({ score, label }) => (
            <div key={score} className="relative flex-1 text-center">
              <input
                type="radio"
                id={`${inputName}-${score}`}
                name={inputName}
                value={score}
                checked={answer === score}
                onChange={() => onAnswerChange(question.id, score)}
                className="sr-only peer"
                aria-label={label}
              />
              <label 
                htmlFor={`${inputName}-${score}`}
                className={`flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 rounded-full cursor-pointer transition-all duration-200 ease-in-out transform hover:scale-110 focus:outline-none ring-purple-500 ring-offset-2
                  bg-gray-200 text-gray-600 hover:bg-purple-200
                  peer-checked:bg-purple-600 peer-checked:text-white peer-checked:shadow-lg peer-checked:scale-110
                  peer-focus-visible:ring-2
                  `}
              >
                <span className="text-base sm:text-lg font-bold">{score}</span>
              </label>
            </div>
          ))}
        </div>

        <span className="text-xs text-gray-500 text-center hidden sm:block sm:w-1/5">{LIKERT_SCALE[4].label}</span>
      </div>

      <div className="flex justify-between text-xs text-gray-500 mt-2 sm:hidden px-1">
          <span>{LIKERT_SCALE[0].label}</span>
          <span>{LIKERT_SCALE[4].label}</span>
      </div>
    </div>
  );
};