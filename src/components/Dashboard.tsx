import React from 'react';

export default function Dashboard() {
  const stats = [
    { label: 'Study Streak', value: '12 days', icon: '🔥', color: 'from-orange-400 to-red-500' },
    { label: 'Topics Mastered', value: '24', icon: '🎯', color: 'from-green-400 to-emerald-500' },
    { label: 'Questions Solved', value: '156', icon: '✅', color: 'from-blue-400 to-indigo-500' },
    { label: 'Avg. Score', value: '87%', icon: '⭐', color: 'from-yellow-400 to-amber-500' }
  ];

  const recentSessions = [
    { title: 'Data Structures Notes', date: '2 hours ago', type: 'Exam', progress: 85 },
    { title: 'Python Interview Prep', date: '1 day ago', type: 'Interview', progress: 100 },
    { title: 'Algorithm Analysis', date: '2 days ago', type: 'Exam', progress: 60 }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-gray-800 mb-8">📊 Your Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, idx) => (
          <div key={idx} className={`bg-gradient-to-br ${stat.color} rounded-xl p-6 text-white shadow-lg`}>
            <div className="text-4xl mb-2">{stat.icon}</div>
            <div className="text-3xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm opacity-90">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">📚 Recent Sessions</h3>
        <div className="space-y-4">
          {recentSessions.map((session, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800">{session.title}</h4>
                <p className="text-sm text-gray-500">{session.date} • {session.type} Mode</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${session.progress}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-600">{session.progress}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
