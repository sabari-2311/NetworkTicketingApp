import React from 'react';

export default function TicketCard({ ticket }) {
  // Calculate SLA countdown
  const countdown = Math.max(0, new Date(ticket.slaDeadline) - new Date());
  let color = 'text-green-600 bg-green-50';
  let statusColor = '';
  
  // SLA color logic
  if (countdown < 60 * 60 * 1000) {
    color = 'text-red-600 bg-red-50';
  } else if (countdown < 6 * 60 * 60 * 1000) {
    color = 'text-yellow-600 bg-yellow-50';
  }

  // Status color logic
  switch (ticket.status.toLowerCase()) {
    case 'open':
      statusColor = 'bg-blue-100 text-blue-800';
      break;
    case 'in progress':
      statusColor = 'bg-yellow-100 text-yellow-800';
      break;
    case 'resolved':
      statusColor = 'bg-green-100 text-green-800';
      break;
    default:
      statusColor = 'bg-gray-100 text-gray-800';
  }

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition-shadow duration-300">
      <div className="flex justify-between items-start mb-4">
        <h5 className="text-xl font-bold text-gray-800 leading-tight">
          {ticket.issueDescription}
        </h5>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor}`}>
          {ticket.status}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-center">
          <span className="text-gray-600 font-medium">Severity:</span>
          <span className="ml-2 px-3 py-1 bg-gray-100 rounded-full text-sm">
            {ticket.severity}
          </span>
        </div>

        <div className={`flex items-center ${color} rounded-lg p-3`}>
          <svg 
            className="w-5 h-5 mr-2" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <div>
            <span className="font-medium">SLA Deadline:</span>
            <span className="ml-2">
              {ticket.slaDeadline ? new Date(ticket.slaDeadline).toLocaleString() : 'N/A'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
