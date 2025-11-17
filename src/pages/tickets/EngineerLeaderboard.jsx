import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function EngineerLeaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    api.get('/engineer-leaderboard').then(res => setLeaderboard(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="text-2xl mr-3">🏆</span>
            Engineer Leaderboard
          </h2>
          
          <div className="overflow-x-auto">
            <table className="min-w-full rounded-lg overflow-hidden">
              <thead className="bg-gradient-to-r from-indigo-600 to-indigo-800">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Engineer</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Tickets Resolved</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Avg Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {leaderboard.map((eng, idx) => (
                  <tr 
                    key={eng.engineerId} 
                    className={`
                      transition-colors duration-200 hover:bg-gray-50
                      ${idx === 0 ? 'bg-yellow-50' : ''}
                      ${idx === 1 ? 'bg-gray-50' : ''}
                      ${idx === 2 ? 'bg-orange-50' : ''}
                    `}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        {idx < 3 ? (
                          <span className="mr-2">
                            {idx === 0 && '🥇'}
                            {idx === 1 && '🥈'}
                            {idx === 2 && '🥉'}
                          </span>
                        ) : null}
                        {idx + 1}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium">{eng.engineerName}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm">
                        {eng.ticketsResolved}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-yellow-500 mr-1">⭐</span>
                        {eng.avgRating.toFixed(2)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
