// client/src/pages/BidderDashboard.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BidderCollection from '../components/Gallery/BidderCollection';
import ScrollProgress from '../components/Shared/ScrollProgress';

function BidderDashboard() {
  const { user, loading } = useAuth();

  if (loading) return null;

  if (!user || (user.ROLE || user.role) !== 'bidder') {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <ScrollProgress />
      <Routes>
        <Route index element={<BidderCollection />} />
      </Routes>
    </>
  );
}

export default BidderDashboard;