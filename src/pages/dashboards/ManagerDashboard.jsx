import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import TicketCard from '../../components/TicketCard';
import EmptyState from '../../components/UI/EmptyState';

export default function ManagerDashboard() {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [engineerLeaderboard, setEngineerLeaderboard] = useState([]);
  const [slaBreaches, setSlaBreaches] = useState([]);

  useEffect(() => {
    api.get("/tickets").then(res => setTickets(res.data || []));
  }, []);

  const handleExport = async () => {
    try {
      const response = await api.get("/export-tickets", { responseType: "blob" });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "tickets.csv");
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      alert("Export failed. Please try again.");
    }
  };

  // For inline demo: fetch leaderboard and SLA breaches on demand
  const loadEngineerLeaderboard = () => {
    api.get("/engineer-leaderboard").then(res => setEngineerLeaderboard(res.data || []));
  };

  const loadSlaBreaches = () => {
    api.get("/sla/breaches").then(res => setSlaBreaches(res.data || []));
  };

  const openCount = tickets.filter(t => (t.status || "").toLowerCase() !== "closed").length;
  const unassignedCount = tickets.filter(t => !t.assignedToName).length;

  const getInitials = (name = "") =>
    name
      .split(" ")
      .map(n => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const statusColor = status => {
    const s = (status || "").toLowerCase();
    if (s.includes("open")) return "bg-green-100 text-green-800";
    if (s.includes("in progress") || s.includes("progress")) return "bg-yellow-100 text-yellow-800";
    if (s.includes("blocked")) return "bg-red-100 text-red-800";
    if (s.includes("closed") || s.includes("resolved")) return "bg-gray-100 text-gray-800";
    return "bg-indigo-100 text-indigo-800";
  };

  const severityColor = sev => {
    const s = (sev || "").toLowerCase();
    if (s.includes("critical")) return "bg-red-200 text-red-800";
    if (s.includes("high")) return "bg-red-100 text-red-700";
    if (s.includes("medium")) return "bg-yellow-100 text-yellow-800";
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="container mx-auto mt-6 px-4">
      <h2 className="text-2xl font-semibold mb-4">Manager Dashboard</h2>

      {/* Top summary + actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white shadow rounded-lg p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-semibold">
            {/* icon or count */}
            {tickets.length}
          </div>
          <div>
            <div className="text-sm text-gray-500">Total Tickets</div>
            <div className="text-lg font-medium">{tickets.length}</div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600 font-semibold">
            {openCount}
          </div>
          <div>
            <div className="text-sm text-gray-500">Open Tickets</div>
            <div className="text-lg font-medium">{openCount}</div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 font-semibold">
              {unassignedCount}
            </div>
            <div>
              <div className="text-sm text-gray-500">Unassigned</div>
              <div className="text-lg font-medium">{unassignedCount}</div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <button
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition text-sm"
              onClick={() => {
                loadSlaBreaches();
                navigate("/sla-breach-monitor");
              }}
            >
              SLA Breach Monitor
            </button>
            <button
              className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition text-sm"
              onClick={() => {
                loadEngineerLeaderboard();
                navigate("/engineer-leaderboard");
              }}
            >
              Leaderboard
            </button>
          </div>
        </div>
      </div>

      {/* Actions row */}
      <div className="flex items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <button
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition shadow"
            onClick={handleExport}
          >
            Export CSV
          </button>
          <button
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition shadow"
            onClick={() => navigate("/create-ticket")}
          >
            New Ticket
          </button>
        </div>
        <div className="text-sm text-gray-500">Showing {tickets.length} tickets</div>
      </div>

      {/* Tickets grid */}
      <h3 className="text-xl font-medium mb-3">All Tickets</h3>
      {tickets.length === 0 ? (
        <EmptyState
          title="No tickets yet"
          message="Create a ticket to get started or import existing tickets."
          actionLabel="Create Ticket"
          onAction={() => navigate("/create-ticket")}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tickets.map(t => (
            <TicketCard key={t.ticketId} ticket={t} onClick={() => navigate(`/tickets/${t.ticketId}`)} />
          ))}
        </div>
      )}
    </div>
  );
}
