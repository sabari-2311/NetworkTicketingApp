import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import TicketCard from '../../components/TicketCard';
import EmptyState from '../../components/UI/EmptyState';

export default function AgentDashboard() {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [engineers, setEngineers] = useState([]);
  const [filterUnassigned, setFilterUnassigned] = useState(false);
  const [search, setSearch] = useState('');
  const [assigning, setAssigning] = useState({}); // { [ticketId]: loading }

  useEffect(() => {
    fetchTickets();
    api.get('/users/get').then(res => setEngineers((res.data || []).filter(u => u.role === 'ENGINEER')));
  }, []);

  const fetchTickets = async () => {
    try {
      let res = await api.get('/tickets');
      setTickets(res.data || []);
    } catch (e) {
      console.error(e);
    }
  }

  const handleAssign = async (ticketId, engineerId) => {
    if (!engineerId) return;
    setAssigning(prev => ({ ...prev, [ticketId]: true }));
    try {
      await api.post('/assignments', { ticketId, assignedToId: engineerId });
      await fetchTickets();
    } catch (e) {
      console.error(e);
      alert('Assignment failed');
    } finally {
      setAssigning(prev => ({ ...prev, [ticketId]: false }));
    }
  }

  const openCount = tickets.filter(t => (t.status || '').toLowerCase() !== 'closed').length;
  const unassignedCount = tickets.filter(t => !t.assignedToId).length;

  const displayedTickets = tickets
    .filter(t => (filterUnassigned ? !t.assignedToId : true))
    .filter(t => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        (t.issueDescription || '').toLowerCase().includes(q) ||
        (t.shortDescription || '').toLowerCase().includes(q) ||
        (t.ticketId + '').includes(q) ||
        (t.assignedToName || '').toLowerCase().includes(q)
      );
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Agent Dashboard</h2>
          <p className="text-gray-600">Manage and track network support tickets</p>
        </div>

        {/* Summary cards with improved colors */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-indigo-500 to-blue-600 shadow-lg rounded-xl p-6 text-white">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl font-bold">
                {tickets.length}
              </div>
              <div>
                <div className="text-white/80">Total Tickets</div>
                <div className="text-2xl font-bold">{tickets.length}</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg rounded-xl p-6 text-white">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl font-bold">
                {openCount}
              </div>
              <div>
                <div className="text-white/80">Open Tickets</div>
                <div className="text-2xl font-bold">{openCount}</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl font-bold">
                  {unassignedCount}
                </div>
                <div>
                  <div className="text-white/80">Unassigned</div>
                  <div className="text-2xl font-bold">{unassignedCount}</div>
                </div>
              </div>
              <button
                className="bg-white text-orange-600 px-4 py-2 rounded-lg hover:bg-orange-50 transition-all duration-200 font-medium text-sm"
                onClick={() => setFilterUnassigned(!filterUnassigned)}
              >
                {filterUnassigned ? 'Show All' : 'Only Unassigned'}
              </button>
            </div>
          </div>
        </div>

        {/* Actions + Search with improved styling */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full sm:w-auto">
            <button
              onClick={() => navigate('/create-ticket')}
              className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-500 to-blue-600 shadow-lg rounded-xl hover:shadow-xl transition-all duration-200 text-white group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div>
                <div className="text-lg font-bold">Create Ticket</div>
                <div className="text-white/80 text-sm">Log a new issue quickly</div>
              </div>
            </button>

            <button
              onClick={() => navigate('/view-feedback')}
              className="flex items-start gap-4 p-4 bg-gradient-to-r from-purple-500 to-purple-600 shadow-lg rounded-xl hover:shadow-xl transition-all duration-200 text-white group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m-4 4h8M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <div className="text-lg font-bold">View Feedbacks</div>
                <div className="text-white/80 text-sm">Check user feedback</div>
              </div>
            </button>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-1/3">
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search tickets, id, assignee..."
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
            />
          </div>
        </div>

        {/* Tickets list */}
        {displayedTickets.length === 0 ? (
          <EmptyState
            title="No tickets found"
            message="There are no tickets matching your filters or search."
            actionLabel="Create Ticket"
            onAction={() => navigate('/create-ticket')}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {displayedTickets.map(ticket => (
              <div
                key={ticket.ticketId}
                onClick={() => navigate(`/tickets/${ticket.ticketId}`)}
                className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition-all duration-200 border border-gray-100"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm text-gray-400">#{ticket.ticketId}</div>
                    <div className="font-semibold text-gray-800 mt-1">{ticket.issueDescription}</div>
                    <div className="text-sm text-gray-600 mt-2 line-clamp-2">{ticket.shortDescription}</div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${((ticket.status||'').toLowerCase().includes('open')) ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {ticket.status || 'Unknown'}
                    </span>
                    <div className="text-xs text-gray-500">Priority: {ticket.priority || 'N/A'}</div>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-3 text-sm text-gray-600">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm font-medium text-gray-700">
                    { (ticket.assignedToName || ticket.assignedTo || 'U').split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase() }
                  </div>
                  <div>
                    <div className="font-medium text-gray-800">{ticket.assignedToName || 'Unassigned'}</div>
                    <div className="text-xs text-gray-500">Updated: {ticket.updatedAt ? new Date(ticket.updatedAt).toLocaleString() : '-'}</div>
                  </div>
                </div>

                <div className="mt-4">
                  {!ticket.assignedToId ? (
                    <select
                      className="w-full border border-gray-300 rounded px-2 py-2 text-sm"
                      onClick={e => e.stopPropagation()}
                      onChange={e => { e.stopPropagation(); handleAssign(ticket.ticketId, e.target.value); }}
                      defaultValue=""
                    >
                      <option value="">Assign to engineer</option>
                      {engineers.map(e => (
                        <option key={e.userId} value={e.userId}>{e.name}</option>
                      ))}
                    </select>
                  ) : (
                    <div className="text-sm text-gray-700">Assigned to <span className="font-medium">{ticket.assignedToName}</span></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
