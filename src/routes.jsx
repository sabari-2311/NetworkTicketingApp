import React from "react"
import { Routes, Route, Navigate } from "react-router-dom"

// Import pages
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"

import CustomerDashboard from "./pages/dashboards/CustomerDashboard"
import AgentDashboard from "./pages/dashboards/AgentDashboard"
import EngineerDashboard from "./pages/dashboards/EngineerDashboard"
import ManagerDashboard from "./pages/dashboards/ManagerDashboard"

import CreateTicket from "./pages/tickets/CreateTicket"
import ViewTickets from "./pages/tickets/ViewTickets"
import ViewFeedback from "./pages/tickets/ViewFeedback"
import UpdateTicketStatus from "./pages/tickets/UpdateTicketStatus"
import SubmitFeedback from "./pages/tickets/SubmitFeedback"
import ReopenTicket from "./pages/tickets/ReopenTicket";
import EngineerLeaderboard from "./pages/tickets/EngineerLeaderboard";
import SlaBreachMonitor from "./pages/tickets/SLABreachMonitor";

const ProtectedRoute = ({ user, children }) => {
  if (!user) return <Navigate to="/login" />
  return children
}

const RoleBasedDashboard = ({ user, setUser }) => {
  if (!user) return <Navigate to="/login" />

  switch (user.role) {
    case 'CUSTOMER': return <CustomerDashboard />
    case 'AGENT': return <AgentDashboard />
    case 'ENGINEER': return <EngineerDashboard />
    case 'MANAGER': return <ManagerDashboard />
    default: return <Navigate to="/login" />
  }
}

function RoutesConfig({ user, setUser }) {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to="/dashboard" />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute user={user}>
            <RoleBasedDashboard user={user} setUser={setUser} />
          </ProtectedRoute>
        }
      />

      {/* Role-agnostic protected pages */}
      <Route
        path="/create-ticket"
        element={
          <ProtectedRoute user={user}>
            <CreateTicket />
          </ProtectedRoute>
        }
      />
      <Route
        path="/view-tickets"
        element={
          <ProtectedRoute user={user}>
            <ViewTickets />
          </ProtectedRoute>
        }
      />
      <Route
        path="/view-feedback"
        element={
          <ProtectedRoute user={user}>
            <ViewFeedback />
          </ProtectedRoute>
        }
      />
      <Route
        path="/update-ticket-status"
        element={
          <ProtectedRoute user={user}>
            <UpdateTicketStatus />
          </ProtectedRoute>
        }
      />
      <Route
        path="/submit-feedback"
        element={
          <ProtectedRoute user={user}>
            <SubmitFeedback />
          </ProtectedRoute>
        }
      />
      <Route
        path="/reopen-ticket"
        element={
          <ProtectedRoute user={user}>
            <ReopenTicket />
          </ProtectedRoute>
        }
      />

      <Route
        path="/engineer-leaderboard"
        element={
          <ProtectedRoute user={user}>
            <EngineerLeaderboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/sla-breach-monitor"
        element={
          <ProtectedRoute user={user}>
            <SlaBreachMonitor />
          </ProtectedRoute>
        }
      />

      {/* More role-specific or general routes can go here */}
    </Routes>
  )
}

export default RoutesConfig
