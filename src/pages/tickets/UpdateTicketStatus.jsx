import React, { useEffect, useState } from "react";
import api from "../../services/api";

export default function UpdateTicketStatus() {
  const [tickets, setTickets] = useState([]);
  const [statusUpdates, setStatusUpdates] = useState({}); // ticketId -> new status
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAssignedTickets = async () => {
      try {
        const response = await api.get("/tickets/assigned"); 
        setTickets(response.data);
      } catch (error) {
        console.error("Failed to fetch assigned tickets", error);
      }
    };
    fetchAssignedTickets();
  }, []);

  const handleStatusChange = (ticketId, newStatus) => {
    setStatusUpdates((prev) => ({ ...prev, [ticketId]: newStatus }));
  };

  const handleUpdateStatus = async (ticketId) => {
    const newStatus = statusUpdates[ticketId];
    if (!newStatus) {
      alert("Please select a status before updating.");
      return;
    }
    setLoading(true);
    try {
      await api.patch(`/tickets/${ticketId}/status`, { status: newStatus });
      const response = await api.get("/tickets/assigned");
      setTickets(response.data);
      setStatusUpdates((prev) => {
        const copy = { ...prev };
        delete copy[ticketId];
        return copy;
      });
      alert("Status updated successfully.");
    } catch (error) {
      console.error("Failed to update ticket status", error);
      alert("Failed to update status. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Update Ticket Status</h2>
              <p className="text-gray-600 mt-1">Manage and update your assigned tickets</p>
            </div>
            <div className="bg-blue-100 px-4 py-2 rounded-lg">
              <span className="text-blue-600 font-semibold">{tickets.length} Assigned</span>
            </div>
          </div>

          {tickets.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-600">No tickets are currently assigned to you.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gradient-to-r from-blue-600 to-blue-800">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Description</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Current Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">New Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {tickets.map((ticket) => (
                    <tr key={ticket.ticketId} className="hover:bg-blue-50 transition-colors duration-200">
                      <td className="px-6 py-4 font-medium">{ticket.ticketId}</td>
                      <td className="px-6 py-4">{ticket.issueDescription}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium
                          ${ticket.status === 'OPEN' ? 'bg-blue-100 text-blue-800' : ''}
                          ${ticket.status === 'IN_PROGRESS' ? 'bg-yellow-100 text-yellow-800' : ''}
                          ${ticket.status === 'RESOLVED' ? 'bg-green-100 text-green-800' : ''}
                          ${ticket.status === 'CLOSED' ? 'bg-gray-100 text-gray-800' : ''}
                        `}>
                          {ticket.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50"
                          value={statusUpdates[ticket.ticketId] || ""}
                          onChange={(e) => handleStatusChange(ticket.ticketId, e.target.value)}
                        >
                          <option value="">Select status</option>
                          <option value="OPEN">OPEN</option>
                          <option value="IN_PROGRESS">IN PROGRESS</option>
                          <option value="RESOLVED">RESOLVED</option>
                          <option value="CLOSED">CLOSED</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          className={`px-4 py-2 rounded-lg text-white font-medium transition-all duration-200 
                            ${loading 
                              ? "bg-gray-400 cursor-not-allowed" 
                              : "bg-blue-600 hover:bg-blue-700 hover:shadow-md transform hover:scale-[1.02]"
                            }`}
                          disabled={loading}
                          onClick={() => handleUpdateStatus(ticket.ticketId)}
                        >
                          {loading ? "Updating..." : "Update"}
                        </button>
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
