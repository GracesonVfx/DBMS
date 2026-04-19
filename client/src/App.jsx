// client/src/App.jsx
import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import styled from 'styled-components';
import Navbar from './components/Navigation/Navbar';
import Loader from './components/Shared/Loader';
import { useSmoothScroll } from './hooks/useSmoothScroll';

const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Settings = lazy(() => import('./pages/Settings'));
const ArtistDashboard = lazy(() => import('./pages/ArtistDashboard'));
const BidderDashboard = lazy(() => import('./pages/BidderDashboard'));
const AuctioneerDashboard = lazy(() => import('./pages/AuctioneerDashboard'));
const ArtworkDetail = lazy(() => import('./pages/ArtworkDetail'));
const TestFrame = lazy(() => import('./pages/TestFrame'));

const AppWrapper = styled.div`
  min-height: 100vh;
  position: relative;
`;

function App() {
  useSmoothScroll();

  return (
    <AppWrapper>
      <Navbar />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/artist/*" element={<ArtistDashboard />} />
          <Route path="/bidder/*" element={<BidderDashboard />} />
          <Route path="/auctioneer/*" element={<AuctioneerDashboard />} />
          <Route path="/artwork/:id" element={<ArtworkDetail />} />
          <Route path="/test-frame" element={<TestFrame />} />
        </Routes>
      </Suspense>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            fontFamily: "'Lora', serif",
            background: '#2C1810',
            color: '#FAF5E8',
            borderRadius: '8px',
          },
        }}
      />
    </AppWrapper>
  );
}

export default App;