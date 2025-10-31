import React from 'react';

interface HeroProps {
  onModeSelect: (mode: 'exam' | 'interview') => void;
}

export default function Hero({ onModeSelect }: HeroProps) {
  return (
    <div className="relative bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://d64gsuwffb70l.cloudfront.net/6900597f13a908a5870011e4_1761630648639_de466c5c.webp" 
          alt="AI Learning" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Smart Buddy
          </h1>
          <p className="text-xl md:text-2xl text-blue-200 mb-8">
            Your AI-Powered Study Companion for Exams & Interviews
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <button
            onClick={() => onModeSelect('exam')}
            className="group bg-white/10 backdrop-blur-lg rounded-2xl p-8 border-2 border-white/20 hover:border-blue-400 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
          >
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-bold mb-3">Exam Mode</h3>
            <p className="text-blue-200 mb-4">Upload study materials and get AI-generated summaries & practice questions</p>
            <div className="text-blue-400 font-semibold group-hover:text-blue-300">Get Started →</div>
          </button>
          
          <button
            onClick={() => onModeSelect('interview')}
            className="group bg-white/10 backdrop-blur-lg rounded-2xl p-8 border-2 border-white/20 hover:border-purple-400 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
          >
            <div className="text-6xl mb-4">💼</div>
            <h3 className="text-2xl font-bold mb-3">Interview Mode</h3>
            <p className="text-blue-200 mb-4">Practice with domain-specific questions, tips & mock interviews</p>
            <div className="text-purple-400 font-semibold group-hover:text-purple-300">Start Practicing →</div>
          </button>
        </div>
      </div>
    </div>
  );
}
