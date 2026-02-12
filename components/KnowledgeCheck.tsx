
import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../types';

interface Props {
  questions: QuizQuestion[];
  onComplete: () => void;
}

const KnowledgeCheck: React.FC<Props> = ({ questions, onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    setSelected(null);
    setIsCorrect(null);
  }, [currentIdx]);

  const handleCheck = () => {
    if (selected === null) return;
    const correct = selected === questions[currentIdx].correctIndex;
    setIsCorrect(correct);
    if (correct) {
      setTimeout(() => {
        if (currentIdx < questions.length - 1) {
          setCurrentIdx(currentIdx + 1);
        } else {
          setShowResult(true);
          onComplete();
        }
      }, 1500);
    }
  };

  if (showResult) {
    return (
      <div className="bg-green-50 border border-green-200 p-8 rounded-2xl text-center animate-in fade-in zoom-in duration-500">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <i className="fa-solid fa-check-double text-2xl"></i>
        </div>
        <h3 className="text-xl font-bold text-green-900 mb-2">Module Mastery!</h3>
        <p className="text-green-700">You've successfully grasped these concepts. Great job, Trader!</p>
      </div>
    );
  }

  const q = questions[currentIdx];

  return (
    <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-slate-900 flex items-center gap-2">
          <i className="fa-solid fa-graduation-cap text-blue-600"></i>
          Knowledge Check
        </h3>
        <span className="text-xs font-medium text-slate-500 bg-white px-2 py-1 rounded border">
          Question {currentIdx + 1} of {questions.length}
        </span>
      </div>

      <p className="text-slate-800 font-medium mb-4">{q.question}</p>
      
      <div className="space-y-3 mb-6">
        {q.options.map((opt, i) => (
          <button
            key={i}
            disabled={isCorrect !== null}
            onClick={() => setSelected(i)}
            className={`w-full text-left p-4 rounded-xl text-sm transition-all border ${
              selected === i 
                ? (isCorrect === true ? 'bg-green-100 border-green-500 text-green-900' : isCorrect === false ? 'bg-red-100 border-red-500 text-red-900' : 'bg-blue-50 border-blue-500 text-blue-900')
                : 'bg-white border-slate-200 hover:border-blue-300 text-slate-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span>{opt}</span>
              {selected === i && isCorrect === true && <i className="fa-solid fa-check text-green-600"></i>}
              {selected === i && isCorrect === false && <i className="fa-solid fa-xmark text-red-600"></i>}
            </div>
          </button>
        ))}
      </div>

      {isCorrect === false && (
        <p className="text-xs text-red-600 mb-4 animate-bounce">Oops! Try another option.</p>
      )}

      <button
        onClick={handleCheck}
        disabled={selected === null || isCorrect === true}
        className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 disabled:opacity-50 transition-all shadow-lg shadow-slate-200"
      >
        Check Answer
      </button>
    </div>
  );
};

export default KnowledgeCheck;
