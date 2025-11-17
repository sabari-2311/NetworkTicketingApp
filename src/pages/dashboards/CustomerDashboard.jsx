import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import SLACountdown from "../../components/SLACountdown";
import TicketCard from '../../components/TicketCard';
import EmptyState from '../../components/UI/EmptyState';

export default function CustomerDashboard() {
  const [tickets, setTickets] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOwnTickets = async () => {
      try {
        const response = await api.get("/tickets/own");
        setTickets(response.data || []);
      } catch (error) {
        console.error("Failed to load tickets", error);
      }
    };
    fetchOwnTickets();
  }, []);

  const badgeForStatus = (s = "") => {
    const status = (s || "").toLowerCase();
    if (status.includes("open")) return "bg-green-100 text-green-800";
    if (status.includes("in progress")) return "bg-yellow-100 text-yellow-800";
    if (status.includes("blocked")) return "bg-red-100 text-red-800";
    if (status.includes("closed") || status.includes("resolved")) return "bg-gray-100 text-gray-800";
    return "bg-indigo-100 text-indigo-800";
  };

  const badgeForSeverity = (sev = "") => {
    const s = (sev || "").toLowerCase();
    if (s.includes("critical")) return "bg-red-200 text-red-800";
    if (s.includes("high")) return "bg-red-100 text-red-700";
    if (s.includes("medium")) return "bg-yellow-100 text-yellow-800";
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="container mx-auto mt-6 px-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">Customer Dashboard</h2>
        <div className="text-sm text-gray-500">Showing {tickets.length} tickets</div>
      </div>

      {/* Action cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <button
          onClick={() => navigate("/create-ticket")}
          className="flex items-center gap-3 p-4 bg-white shadow rounded-lg hover:shadow-lg transition"
        >
          <div className="w-12 h-12 rounded-md bg-blue-50 flex items-center justify-center text-blue-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <div className="text-left">
            <div className="text-sm font-medium text-gray-800">Create a Ticket</div>
            <div className="text-xs text-gray-500 mt-1">Report an issue — we'll follow up quickly.</div>
          </div>
        </button>

        <button
          onClick={() => navigate("/reopen-ticket")}
          className="flex items-center gap-3 p-4 bg-white shadow rounded-lg hover:shadow-lg transition"
        >
          <div className="w-12 h-12 rounded-md bg-yellow-50 flex items-center justify-center text-yellow-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h4l3 10 4-18 3 8h4" />
            </svg>
          </div>
          <div className="text-left">
            <div className="text-sm font-medium text-gray-800">Reopen a Ticket</div>
            <div className="text-xs text-gray-500 mt-1">Bring back a closed ticket for follow-up.</div>
          </div>
        </button>

        <button
          onClick={() => navigate("/submit-feedback")}
          className="flex items-center gap-3 p-4 bg-white shadow rounded-lg hover:shadow-lg transition"
        >
          <div className="w-12 h-12 rounded-md bg-green-50 flex items-center justify-center text-green-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m-4 4h8M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="text-left">
            <div className="text-sm font-medium text-gray-800">Submit Feedback</div>
            <div className="text-xs text-gray-500 mt-1">Tell us how we did — help us improve.</div>
          </div>
        </button>
      </div>

      <h3 className="text-xl font-medium mb-3">Your Tickets</h3>

      {tickets.length === 0 ? (
        <EmptyState
          title="No tickets yet"
          message="Create a ticket to get support or check back later."
          actionLabel="Create Ticket"
          onAction={() => navigate("/create-ticket")}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tickets.map((ticket) => (
            <article
              key={ticket.ticketId}
              onClick={() => navigate(`/tickets/${ticket.ticketId}`)}
              className="bg-white shadow rounded-lg p-4 hover:shadow-lg transition cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="text-sm text-gray-400">#{ticket.ticketId}</div>
                  <h4 className="font-semibold text-gray-800 mt-1">{ticket.issueDescription}</h4>
                  <p className="text-sm text-gray-600 mt-2 line-clamp-3">{ticket.shortDescription || "No description provided."}</p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${badgeForStatus(ticket.status)}`}>
                    {ticket.status || "Unknown"}
                  </span>
                  <span className={`px-2 py-1 text-xs rounded-full ${badgeForSeverity(ticket.severity)}`}>
                    {ticket.severity || "N/A"}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  <div className="font-medium text-gray-800">{ticket.priority || "Priority N/A"}</div>
                  <div className="text-xs text-gray-500">Updated: {ticket.updatedAt ? new Date(ticket.updatedAt).toLocaleString() : "-"}</div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-gray-400">SLA</div>
                  <div className="mt-1">
                    <SLACountdown slaEndTime={ticket.slaDeadline} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}