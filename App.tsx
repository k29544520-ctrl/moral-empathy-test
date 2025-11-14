
import React, { useState, useMemo } from 'react';
import { QUESTIONS, LIKERT_SCALE, EMPATHY_TYPE_DETAILS } from './constants';
import { EmpathyType } from './types';
import type { Question, Scores } from './types';
import { QuestionItem } from './components/QuestionItem';
import { ResultsDisplay } from './components/ResultsDisplay';

const App: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [scores, setScores] = useState<Scores | null>(null);
  const [finalType, setFinalType] = useState<EmpathyType | null>(null);

  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);
  const isAllAnswered = useMemo(() => answeredCount === QUESTIONS.length, [answeredCount]);

  const handleAnswerChange = (questionId: number, score: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: score }));
  };

  const calculateResults = () => {
    const newScores: Scores = { FA: 0, TA: 0, FP: 0, TP: 0 };

    QUESTIONS.forEach(question => {
      const score = answers[question.id] || 0;
      newScores[question.type] += score;
    });

    const finalTypeResult = Object.keys(newScores).reduce((a, b) => newScores[a as EmpathyType] > newScores[b as EmpathyType] ? a : b) as EmpathyType;
    
    setScores(newScores);
    setFinalType(finalTypeResult);
    setIsCompleted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setIsCompleted(false);
    setScores(null);
    setFinalType(null);
    window.scrollTo(0, 0);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 font-sans">
      <div className="container mx-auto p-4 sm:p-6 md:p-8 max-w-4xl">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
            공감 유형 진단 검사
          </h1>
          <p className="text-gray-600 mt-2 sm:mt-4 text-base sm:text-lg">
            나의 공감 스타일은 무엇일까요?
          </p>
        </header>

        <main className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 md:p-10 transition-all duration-500">
          {!isCompleted ? (
            <>
              <div className="space-y-8">
                {QUESTIONS.map((question, index) => (
                  <QuestionItem
                    key={question.id}
                    question={question}
                    index={index}
                    answer={answers[question.id]}
                    onAnswerChange={handleAnswerChange}
                  />
                ))}
              </div>

              <footer className="sticky bottom-0 bg-white bg-opacity-90 backdrop-blur-sm -mx-6 -mb-6 sm:-mx-8 sm:-mb-8 md:-mx-10 md:-mb-10 mt-8 p-4 sm:p-6 border-t border-gray-200 rounded-b-2xl">
                <div className="flex flex-col sm:flex-row items-center justify-between max-w-4xl mx-auto">
                    <div className="text-sm text-gray-600 mb-3 sm:mb-0">
                        <span>{answeredCount}</span> / <span>{QUESTIONS.length}</span> 문항 응답 완료
                        <div className="w-full sm:w-48 bg-gray-200 rounded-full h-2.5 mt-1">
                            <div 
                                className="bg-gradient-to-r from-purple-500 to-pink-500 h-2.5 rounded-full transition-all duration-300" 
                                style={{ width: `${(answeredCount / QUESTIONS.length) * 100}%` }}>
                            </div>
                        </div>
                    </div>
                    <button
                      onClick={calculateResults}
                      disabled={!isAllAnswered}
                      className="w-full sm:w-auto px-8 py-3 text-lg font-bold text-white rounded-lg shadow-md transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-300"
                    >
                      결과 보기
                    </button>
                </div>
              </footer>
            </>
          ) : (
            <ResultsDisplay scores={scores!} finalType={finalType!} onReset={handleReset} />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
