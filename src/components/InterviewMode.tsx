import React, { useState } from 'react';
import { domains } from '../data/domains';
import { mockQuestions } from '../data/questions';

export default function InterviewMode() {
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
  const [showQuestions, setShowQuestions] = useState(false);

  const handleDomainSelect = (domainName: string) => {
    setSelectedDomain(domainName);
    setShowQuestions(true);
  };

  const currentQuestions = selectedDomain && mockQuestions[selectedDomain as keyof typeof mockQuestions] 
    ? mockQuestions[selectedDomain as keyof typeof mockQuestions] 
    : [];

  return (
    <div className="max-w-7xl mx-auto">
      {!showQuestions ? (
        <>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">💼 Choose Your Domain</h2>
            <p className="text-xl text-gray-600">Select a topic to start your interview preparation</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {domains.map((domain) => (
              <button
                key={domain.id}
                onClick={() => handleDomainSelect(domain.name)}
                className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
              >
                <div className={`bg-gradient-to-br ${domain.color} p-6`}>
                  <img src={domain.icon} alt={domain.name} className="w-20 h-20 mx-auto rounded-lg" />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 mb-1">{domain.name}</h3>
                  <p className="text-sm text-gray-500">{domain.questionCount} questions</p>
                </div>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setShowQuestions(false)}
            className="mb-6 text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-2"
          >
            ← Back to Domains
          </button>
          
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              {selectedDomain} Interview Questions
            </h2>
            
            <div className="space-y-6">
              {currentQuestions.map((item, idx) => (
                <div key={idx} className="border-l-4 border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-bold text-gray-800">Q{idx + 1}: {item.q}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      item.difficulty === 'easy' ? 'bg-green-200 text-green-800' :
                      item.difficulty === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                      'bg-red-200 text-red-800'
                    }`}>
                      {item.difficulty}
                    </span>
                  </div>
                  <p className="text-gray-700 bg-white p-4 rounded-lg">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
