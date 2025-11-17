import React from "react";
import SLACountdown from "./SLACountdown"; // Adjust path as needed

export default function TicketTable({ tickets }) {
  if (!tickets || tickets.length === 0) {
    return <p className="text-gray-600">No tickets found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300 divide-y divide-gray-200">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">ID</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Description</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Status</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Severity</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Priority</th>
            <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">SLA Countdown</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {tickets.map((ticket) => (
            <tr key={ticket.ticketId} className="hover:bg-gray-50">
              <td className="px-4 py-2">{ticket.ticketId}</td>
              <td className="px-4 py-2">{ticket.issueDescription}</td>
              <td className="px-4 py-2">{ticket.status}</td>
              <td className="px-4 py-2">{ticket.severity}</td>
              <td className="px-4 py-2">{ticket.priority}</td>
              <td className="px-4 py-2">
                <SLACountdown slaEndTime={ticket.slaEndTime} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
