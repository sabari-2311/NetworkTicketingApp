import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import SLACountdown from "../../components/SLACountdown";
import TicketCard from '../../components/TicketCard';
import EmptyState from '../../components/UI/EmptyState';

export default function EngineerDashboard() {
  const navigate = useNavigate();
  const [assignedTickets, setAssignedTickets] = useState([]);

  useEffect(() => {
    const fetchAssignedTickets = async () => {
      try {
        const response = await api.get("/tickets/assigned");
        setAssignedTickets(response.data || []);
      } catch (error) {
        console.error("Failed to fetch assigned tickets", error);
        setAssignedTickets([]);
      }
    };
    fetchAssignedTickets();
  }, []);

  const total = assignedTickets.length;
  const openCount = assignedTickets.filter((t) => (t.status || "").toLowerCase() !== "closed").length;
  const overdueCount = assignedTickets.filter((t) => {
    if (!t.slaDeadline) return false;
    const d = new Date(t.slaDeadline);
    return d.getTime() < Date.now() && !(t.status || "").toLowerCase().includes("closed");
  }).length;

  const statusBadge = (s = "") => {
    const st = (s || "").toLowerCase();
    if (st.includes("open")) return "bg-green-100 text-green-800";
    if (st.includes("in progress") || st.includes("progress")) return "bg-yellow-100 text-yellow-800";
    if (st.includes("blocked")) return "bg-red-100 text-red-800";
    if (st.includes("closed") || st.includes("resolved")) return "bg-gray-100 text-gray-800";
    return "bg-indigo-100 text-indigo-800";
  };

  const severityBadge = (sev = "") => {
    const s = (sev || "").toLowerCase();
    if (s.includes("critical")) return "bg-red-200 text-red-800";
    if (s.includes("high")) return "bg-red-100 text-red-700";
    if (s.includes("medium")) return "bg-yellow-100 text-yellow-800";
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="container mx-auto mt-6 px-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">Engineer Dashboard</h2>

        <div className="flex items-center gap-3">
          <button
            className="inline-flex items-center gap-2 bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600 transition shadow"
            onClick={() => navigate("/update-ticket-status")}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            Update Status
          </button>

          <button
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition shadow"
            onClick={() => navigate("/view-feedback")}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h6m-6 4h10" />
            </svg>
            Feedback
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white shadow rounded-lg p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-semibold">
            {total}
          </div>
          <div>
            <div className="text-sm text-gray-500">Assigned</div>
            <div className="text-lg font-medium">{total}</div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600 font-semibold">
            {openCount}
          </div>
          <div>
            <div className="text-sm text-gray-500">Open</div>
            <div className="text-lg font-medium">{openCount}</div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-600 font-semibold">
            {overdueCount}
          </div>
          <div>
            <div className="text-sm text-gray-500">Overdue SLA</div>
            <div className="text-lg font-medium">{overdueCount}</div>
          </div>
        </div>
      </div>

      <h3 className="text-xl font-medium mb-3">Tickets Assigned to You</h3>

      {assignedTickets.length === 0 ? (
        <EmptyState
          title="No assigned tickets"
          message="You have no tickets assigned. Check back later or pull new assignments."
          actionLabel="Refresh"
          onAction={() => window.location.reload()}
        />
      ) : (
        <>
          {/* Table for md+ */}
          <div className="hidden md:block bg-white shadow rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">ID</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Description</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Severity</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Priority</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">SLA</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {assignedTickets.map((t) => (
                    <tr
                      key={t.ticketId}
                      className="hover:bg-gray-50 cursor-pointer"
                      onClick={() => navigate(`/tickets/${t.ticketId}`)}
                    >
                      <td className="px-4 py-3 align-top text-sm text-gray-700">{t.ticketId}</td>
                      <td className="px-4 py-3 align-top text-sm text-gray-800">{t.issueDescription}</td>
                      <td className="px-4 py-3 align-top">
                        <span className={`px-2 py-1 text-xs rounded-full ${statusBadge(t.status)}`}>
                          {t.status || "Unknown"}
                        </span>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <span className={`px-2 py-1 text-xs rounded-full ${severityBadge(t.severity)}`}>
                          {t.severity || "N/A"}
                        </span>
                      </td>
                      <td className="px-4 py-3 align-top text-sm text-gray-700">{t.priority || "-"}</td>
                      <td className="px-4 py-3 align-top text-sm text-gray-700">
                        <SLACountdown slaEndTime={t.slaDeadline} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Card list for small screens */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {assignedTickets.map((t) => (
              <article
                key={t.ticketId}
                onClick={() => navigate(`/tickets/${t.ticketId}`)}
                className="bg-white shadow rounded-lg p-4 hover:shadow-lg transition cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="text-sm text-gray-400">#{t.ticketId}</div>
                    <div className="font-semibold text-gray-800 mt-1">{t.issueDescription}</div>
                    <div className="text-sm text-gray-600 mt-2 line-clamp-2">{t.shortDescription || "-"}</div>
                    <div className="mt-3 flex items-center gap-3 text-sm text-gray-600">
                      <div className={`px-2 py-1 text-xs rounded-full ${statusBadge(t.status)}`}>
                        {t.status || "Unknown"}
                      </div>
                      <div className={`px-2 py-1 text-xs rounded-full ${severityBadge(t.severity)}`}>
                        {t.severity || "N/A"}
                      </div>
                      <div className="text-xs text-gray-500">Priority: {t.priority || "-"}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs text-gray-400">SLA</div>
                    <div className="mt-1">
                      <SLACountdown slaEndTime={t.slaDeadline} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
