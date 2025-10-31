import React, { useState } from 'react';
import Hero from './Hero';
import ExamMode from './ExamMode';
import InterviewMode from './InterviewMode';
import ChatInterface from './ChatInterface';
import Dashboard from './Dashboard';

export default function AppLayout() {
  const [currentView, setCurrentView] = useState<'home' | 'exam' | 'interview' | 'dashboard' | 'chat'>('home');

  const handleModeSelect = (mode: 'exam' | 'interview') => {
    setCurrentView(mode);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button 
              onClick={() => setCurrentView('home')}
              className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
            >
              Smart Buddy
            </button>
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentView('dashboard')}
                className="px-4 py-2 text-gray-700 hover:text-blue-600 font-semibold transition-colors"
              >
                Dashboard
              </button>
              <button
                onClick={() => setCurrentView('exam')}
                className="px-4 py-2 text-gray-700 hover:text-blue-600 font-semibold transition-colors"
              >
                Exam Mode
              </button>
              <button
                onClick={() => setCurrentView('interview')}
                className="px-4 py-2 text-gray-700 hover:text-blue-600 font-semibold transition-colors"
              >
                Interview Mode
              </button>
              <button
                onClick={() => setCurrentView('chat')}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                💬 Ask AI
              </button>
            </div>
          </div>
        </div>
      </nav>

      {currentView === 'home' && <Hero onModeSelect={handleModeSelect} />}
      
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        {currentView === 'exam' && <ExamMode />}
        {currentView === 'interview' && <InterviewMode />}
        {currentView === 'dashboard' && <Dashboard />}
        {currentView === 'chat' && <ChatInterface />}
      </div>

      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Smart Buddy</h3>
              <p className="text-gray-400">Your AI study companion for success</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Features</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Exam Preparation</li>
                <li>Interview Training</li>
                <li>AI Summaries</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>FAQs</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            © 2025 Smart Buddy. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
