
import React from 'react';
import { ModuleId } from '../types';

interface Props {
  type: ModuleId;
}

const AnimatedIllustration: React.FC<Props> = ({ type }) => {
  const renderIllustration = () => {
    switch (type) {
      case ModuleId.FUNDAMENTALS:
        return (
          <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
            <circle cx="100" cy="100" r="80" fill="#EBF5FF" className="animate-pulse" />
            <text x="50" y="115" fontSize="40" className="animate-bounce" style={{ animationDuration: '3s' }}>€</text>
            <text x="110" y="115" fontSize="40" className="animate-bounce" style={{ animationDuration: '2.5s' }}>$</text>
            <path d="M40 100 Q 100 40 160 100" stroke="#3B82F6" strokeWidth="4" fill="none" className="animate-[dash_2s_linear_infinite]" strokeDasharray="10 10" />
            <path d="M40 100 Q 100 160 160 100" stroke="#3B82F6" strokeWidth="4" fill="none" className="animate-[dash_2s_linear_infinite]" strokeDasharray="10 10" style={{ animationDirection: 'reverse' }} />
          </svg>
        );
      case ModuleId.ETHICS:
        return (
          <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
            <rect x="40" y="140" width="120" height="10" fill="#475569" />
            <g className="origin-center animate-[wiggle_4s_ease-in-out_infinite]">
              <path d="M100 40 L100 140" stroke="#475569" strokeWidth="4" />
              <path d="M50 140 L150 140" stroke="#475569" strokeWidth="6" />
              <circle cx="50" cy="140" r="15" fill="#EF4444" />
              <circle cx="150" cy="140" r="15" fill="#10B981" />
            </g>
          </svg>
        );
      case ModuleId.RISK_MANAGEMENT:
        return (
          <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
            <path d="M100 30 L160 60 L160 120 C 160 160 100 180 100 180 C 100 180 40 160 40 120 L 40 60 Z" fill="#DBEAFE" stroke="#2563EB" strokeWidth="4" className="animate-pulse" />
            <path d="M80 100 L95 115 L125 85" stroke="#2563EB" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case ModuleId.PSYCHOLOGY:
        return (
          <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
            <circle cx="100" cy="100" r="60" fill="#F1F5F9" />
            <circle cx="100" cy="100" r="40" fill="#3B82F6" className="opacity-20 animate-ping" />
            <path d="M70 100 C 70 60, 130 60, 130 100 S 70 140, 70 100" stroke="#3B82F6" strokeWidth="4" fill="none" className="animate-[spin_10s_linear_infinite]" />
            <path d="M80 100 C 80 70, 120 70, 120 100 S 80 130, 80 100" stroke="#60A5FA" strokeWidth="2" fill="none" className="animate-[spin_6s_linear_infinite]" />
          </svg>
        );
      case ModuleId.FUND_MANAGEMENT:
        return (
          <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
            <rect x="60" y="60" width="80" height="100" rx="10" fill="#1E293B" />
            <circle cx="100" cy="110" r="20" stroke="#F1F5F9" strokeWidth="4" fill="none" className="animate-[spin_4s_linear_infinite]" />
            <rect x="98" y="90" width="4" height="10" fill="#F1F5F9" />
            <circle cx="100" cy="110" r="5" fill="#F1F5F9" />
            <path d="M140 100 L160 100" stroke="#10B981" strokeWidth="6" strokeLinecap="round" className="animate-bounce" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex items-center justify-center p-4 bg-white rounded-2xl mb-6 shadow-sm overflow-hidden">
      {renderIllustration()}
      <style>{`
        @keyframes wiggle {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
        @keyframes dash {
          to { stroke-dashoffset: 20; }
        }
      `}</style>
    </div>
  );
};

export default AnimatedIllustration;
