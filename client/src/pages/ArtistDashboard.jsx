// client/src/pages/ArtistDashboard.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ArtistGallery from '../components/Gallery/ArtistGallery';
import ScrollProgress from '../components/Shared/ScrollProgress';

function ArtistDashboard() {
  const { user, loading } = useAuth();

  if (loading) return null;
  
  if (!user || (user.ROLE || user.role) !== 'artist') {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <ScrollProgress />
      <Routes>
        <Route index element={<ArtistGallery />} />
      </Routes>
    </>
  );
}

export default ArtistDashboard;