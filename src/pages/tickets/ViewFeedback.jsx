import React, { useEffect, useState } from "react";
import api from "../../services/api";

export default function ViewFeedback() {
  const [ticketId, setTicketId] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllFeedbacks();
  }, []);

  const fetchAllFeedbacks = async () => {
    setLoading(true);
    try {
      const res = await api.get("/feedback");
      setFeedbacks(res.data);
    } catch (err) {
      console.error("Failed to fetch all feedbacks:", err);
      setFeedbacks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!ticketId) {
      alert("Please enter a Ticket ID");
      return;
    }
    setLoading(true);
    try {
      const res = await api.get(`/feedback/ticket/${ticketId}`);
      setFeedbacks(res.data);
    } catch (err) {
      console.error("Failed to fetch feedback by ticket ID:", err);
      setFeedbacks([]);
      alert("No feedback found for this Ticket ID");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setTicketId(e.target.value);
    if (e.target.value === "") {
      fetchAllFeedbacks();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Feedback Overview</h2>
              <p className="text-gray-600 mt-1">View and search customer feedback</p>
            </div>
            <div className="bg-blue-100 px-4 py-2 rounded-lg">
              <span className="text-blue-600 font-semibold">{feedbacks.length} Feedbacks</span>
            </div>
          </div>

          <div className="flex mb-6 gap-3">
            <div className="flex-1">
              <input
                type="number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50"
                placeholder="Search by Ticket ID"
                value={ticketId}
                onChange={handleInputChange}
              />
            </div>
            <button
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform transition-all duration-200 hover:scale-[1.02] font-medium"
              onClick={handleSearch}
            >
              Search
            </button>
          </div>

          {feedbacks.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <p className="text-gray-600">No feedback found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gradient-to-r from-blue-600 to-blue-800">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Ticket</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Rating</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Comment</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {feedbacks.map((fb) => (
                    <tr key={fb.feedbackId || fb.id} className="hover:bg-blue-50 transition-colors duration-200">
                      <td className="px-6 py-4 font-medium">{fb.feedbackId || fb.id}</td>
                      <td className="px-6 py-4">{fb.ticketId}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <span className="text-yellow-500 mr-2">{'⭐'.repeat(fb.rating)}</span>
                          <span className="text-gray-600">({fb.rating})</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">{fb.comment}</td>
                      <td className="px-6 py-4 text-gray-600">
                        {new Date(fb.feedbackTime).toLocaleString()}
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
