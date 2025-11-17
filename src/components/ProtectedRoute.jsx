import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const token = sessionStorage.getItem('token'); // check if user is logged in

  if (!token) {
    return <Navigate to="/login" replace />; // redirect to login
  }

  return children; // allow access
}
