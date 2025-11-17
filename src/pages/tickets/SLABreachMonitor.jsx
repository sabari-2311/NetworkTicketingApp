import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import SLACountdown from '../../components/SLACountdown';

export default function SlaBreachMonitor() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
  Promise.all([
    api.get('/sla/expired'),
    api.get('/sla/nearing')
  ]).then(([expired, nearing]) => {
    setTickets([...expired.data, ...nearing.data]);
  });
}, []);

  const isExpired = (deadline) => {
    return new Date(deadline) < new Date();
  };

  const getStatusStyle = (ticket) => {
    if (isExpired(ticket.slaDeadline)) {
      return 'bg-red-100 text-red-800';
    }
    return 'bg-yellow-100 text-yellow-800';
  };

  const getRowStyle = (ticket) => {
    if (isExpired(ticket.slaDeadline)) {
      return 'bg-red-50 hover:bg-red-100';
    }
    return 'bg-yellow-50 hover:bg-yellow-100';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">SLA Breach Monitor</h2>
              <p className="text-gray-600 mt-1">Monitoring tickets approaching and exceeding SLA</p>
            </div>
            <div className="flex gap-4">
              <div className="bg-yellow-100 px-4 py-2 rounded-lg">
                <span className="text-yellow-600 font-semibold">
                  {tickets.filter(t => !isExpired(t.slaDeadline)).length} Approaching
                </span>
              </div>
              <div className="bg-red-100 px-4 py-2 rounded-lg">
                <span className="text-red-600 font-semibold">
                  {tickets.filter(t => isExpired(t.slaDeadline)).length} Expired
                </span>
              </div>
            </div>
          </div>

          {tickets.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-600">No SLA breaches found at the moment.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gradient-to-r from-red-600 to-red-800">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Ticket ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Issue</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Assigned Engineer</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">SLA Countdown</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {tickets.map(ticket => (
                    <tr 
                      key={ticket.ticketId} 
                      className={`${getRowStyle(ticket)} transition-colors duration-200`}
                    >
                      <td className="px-6 py-4 font-medium">{ticket.ticketId}</td>
                      <td className="px-6 py-4">{ticket.issueDescription}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${getStatusStyle(ticket)}`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {ticket.assignedToName || 
                          <span className="text-red-600 font-medium">Unassigned</span>
                        }
                      </td>
                      <td className="px-6 py-4">
                        <div className={`font-bold ${isExpired(ticket.slaDeadline) ? 'text-red-600' : 'text-yellow-600'}`}>
                          <SLACountdown slaEndTime={ticket.slaDeadline} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
