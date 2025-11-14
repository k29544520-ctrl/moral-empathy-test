import React from 'react';
import type { Scores } from '../types';
import { EmpathyType } from '../types';
import { EMPATHY_TYPE_DETAILS } from '../constants';

interface ResultsDisplayProps {
  scores: Scores;
  finalType: EmpathyType;
  onReset: () => void;
}

const ScoreBar: React.FC<{ type: EmpathyType, score: number, maxScore: number }> = ({ type, score, maxScore }) => {
    const details = EMPATHY_TYPE_DETAILS[type];
    const percentage = (score / maxScore) * 100;

    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-gray-700">{details.title}</span>
                <span className={`font-bold text-lg ${details.color.replace('bg-','text-')}`}>{score}점</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                <div 
                    className={`${details.color} h-4 rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
};


export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ scores, finalType, onReset }) => {
  const finalTypeDetails = EMPATHY_TYPE_DETAILS[finalType];
  const maxScore = 25; // 5 questions * 5 points

  return (
    <div className="text-center animate-fade-in space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-600 mb-2">당신의 공감 유형은...</h2>
        <div className={`p-6 rounded-xl inline-block ${finalTypeDetails.color} text-white shadow-lg`}>
          <h3 className="text-3xl sm:text-4xl font-extrabold">{finalTypeDetails.title}</h3>
        </div>
        <p className="text-xl text-gray-800 mt-4 font-medium">
          "{finalTypeDetails.description}"
        </p>
      </div>

      <div className="text-left bg-purple-50 p-6 rounded-lg border border-purple-200">
        <h4 className="text-lg font-bold text-purple-800 mb-2">유형 상세 설명</h4>
        <p className="text-gray-700 leading-relaxed">
          {finalTypeDetails.details}
        </p>
      </div>
      
      <div className="bg-gray-100 p-6 rounded-lg text-left space-y-4">
        <h4 className="text-xl font-bold text-gray-800 mb-4 text-center">유형별 점수</h4>
        {Object.values(EmpathyType).map(type => (
          <ScoreBar key={type} type={type} score={scores[type]} maxScore={maxScore} />
        ))}
      </div>

      <button
        onClick={onReset}
        className="px-8 py-3 text-lg font-bold text-white bg-gradient-to-r from-gray-700 to-gray-800 rounded-lg shadow-md hover:scale-105 transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-gray-400"
      >
        다시 검사하기
      </button>
    </div>
  );
};
