import React, { useState } from 'react';

export default function ExamMode() {
  const [file, setFile] = useState<File | null>(null);
  const [summary, setSummary] = useState('');
  const [questions, setQuestions] = useState<string[]>([]);
  const [processing, setProcessing] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const processDocument = () => {
    if (!file) return;
    setProcessing(true);
    
    setTimeout(() => {
      setSummary('This document covers key concepts in data structures including arrays, linked lists, and trees. Important topics: Time complexity O(n), space optimization, and algorithm design patterns. Focus on understanding recursion and dynamic programming approaches.');
      setQuestions([
        'What is the time complexity of binary search?',
        'Explain the difference between stack and queue',
        'How does a hash table handle collisions?',
        'What are the advantages of linked lists over arrays?',
        'Describe the process of tree traversal (inorder, preorder, postorder)'
      ]);
      setProcessing(false);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">📚 Upload Study Material</h2>
        
        <div className="border-4 border-dashed border-blue-300 rounded-xl p-12 text-center hover:border-blue-500 transition-colors">
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <div className="text-6xl mb-4">📄</div>
            <p className="text-xl text-gray-600 mb-2">
              {file ? file.name : 'Click to upload or drag and drop'}
            </p>
            <p className="text-sm text-gray-400">PDF, DOCX, or TXT (Max 50MB)</p>
          </label>
        </div>
        
        {file && (
          <button
            onClick={processDocument}
            disabled={processing}
            className="mt-6 w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50"
          >
            {processing ? 'Processing...' : 'Generate Summary & Questions'}
          </button>
        )}
      </div>

      {summary && (
        <>
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">📝 AI Summary</h3>
            <p className="text-gray-700 leading-relaxed">{summary}</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">❓ Practice Questions</h3>
            <div className="space-y-4">
              {questions.map((q, idx) => (
                <div key={idx} className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg border-l-4 border-purple-500">
                  <p className="text-gray-800 font-medium">{idx + 1}. {q}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
