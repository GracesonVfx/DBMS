// client/src/pages/AuctioneerDashboard.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import FormField from '../components/Forms/FormField';
import ScrollProgress from '../components/Shared/ScrollProgress';

const DashboardContainer = styled.div`
  min-height: 100vh;
  padding: 120px 4rem 4rem;
  max-width: 1000px;
  margin: 0 auto;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 100px 1.5rem 2rem;
  }
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2.5rem;
  color: ${({ theme }) => theme.colors.bark};
  margin-bottom: 2rem;
  
  .accent {
    color: ${({ theme }) => theme.colors.gold};
    font-style: italic;
  }
`;

const CreateAuctionForm = styled(motion.form)`
  background: ${({ theme }) => theme.colors.white};
  padding: 2.5rem;
  border-radius: 16px;
  box-shadow: ${({ theme }) => theme.shadows.md};
  display: grid;
  gap: 1.25rem;
  margin-bottom: 3rem;
`;

const FormTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.bark};
`;

const FieldRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`;

const SubmitButton = styled(motion.button)`
  padding: 0.9rem 2rem;
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.cream};
  background: linear-gradient(135deg, #C6993F, #D4AF57);
  border: none;
  border-radius: 8px;
  cursor: pointer;
`;

const AuctionsList = styled.div`
  display: grid;
  gap: 1rem;
`;

const AuctionCard = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background: ${({ theme }) => theme.colors.white};
  border-radius: 12px;
  border-left: 4px solid ${({ $status, theme }) =>
    $status === 'active' ? theme.colors.moss :
    $status === 'ended' ? theme.colors.textMuted : theme.colors.gold};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  
  .info h4 {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.1rem;
    color: ${({ theme }) => theme.colors.bark};
  }
  
  .info p {
    font-family: ${({ theme }) => theme.fonts.ui};
    font-size: 0.85rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
  
  .status {
    font-family: ${({ theme }) => theme.fonts.ui};
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 0.4rem 0.8rem;
    border-radius: 100px;
    background: ${({ $status }) =>
      $status === 'active' ? 'rgba(45, 80, 22, 0.1)' :
      $status === 'ended' ? 'rgba(0,0,0,0.05)' : 'rgba(198, 153, 63, 0.1)'};
    color: ${({ $status, theme }) =>
      $status === 'active' ? theme.colors.moss :
      $status === 'ended' ? theme.colors.textMuted : theme.colors.gold};
  }
`;

function AuctioneerDashboardContent() {
  const { user } = useAuth();
  const [auctions, setAuctions] = useState([]);
  const [auctionForm, setAuctionForm] = useState({
    artworkId: '',
    startTime: '',
    endTime: '',
    startingBid: '',
    reservePrice: '',
    bidIncrement: '10',
  });

  const fetchAuctions = useCallback(async () => {
    try {
      const data = await api.getAuctions();
      setAuctions(data.auctions);
    } catch (err) {
      console.error('Failed to fetch auctions:', err);
    }
  }, []);

  useEffect(() => {
    fetchAuctions();
  }, [fetchAuctions]);

  const handleCreateAuction = async (e) => {
    e.preventDefault();
    try {
      await api.createAuction({
        artworkId: parseInt(auctionForm.artworkId),
        startTime: auctionForm.startTime,
        endTime: auctionForm.endTime,
        startingBid: auctionForm.startingBid,
        reservePrice: auctionForm.reservePrice || undefined,
        bidIncrement: auctionForm.bidIncrement,
      });
      toast.success('Auction created successfully!');
      setAuctionForm({
        artworkId: '', startTime: '', endTime: '',
        startingBid: '', reservePrice: '', bidIncrement: '10',
      });
      fetchAuctions();
    } catch (err) {
      toast.error(err.message || 'Failed to create auction');
    }
  };

  const updateForm = (field, value) => {
    setAuctionForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <DashboardContainer>
      <Title>
        Auction <span className="accent">Management</span>
      </Title>

      <CreateAuctionForm onSubmit={handleCreateAuction}>
        <FormTitle>Create New Auction</FormTitle>
        <FormField
          label="Artwork ID"
          type="number"
          value={auctionForm.artworkId}
          onChange={(v) => updateForm('artworkId', v)}
          placeholder="Enter artwork ID"
          required
        />
        <FieldRow>
          <FormField
            label="Start Time"
            type="datetime-local"
            value={auctionForm.startTime}
            onChange={(v) => updateForm('startTime', v)}
            required
          />
          <FormField
            label="End Time"
            type="datetime-local"
            value={auctionForm.endTime}
            onChange={(v) => updateForm('endTime', v)}
            required
          />
        </FieldRow>
        <FieldRow>
          <FormField
            label="Starting Bid ($)"
            type="number"
            value={auctionForm.startingBid}
            onChange={(v) => updateForm('startingBid', v)}
            placeholder="100"
            required
          />
          <FormField
            label="Reserve Price ($)"
            type="number"
            value={auctionForm.reservePrice}
            onChange={(v) => updateForm('reservePrice', v)}
            placeholder="Optional"
          />
        </FieldRow>
        <FormField
          label="Bid Increment ($)"
          type="number"
          value={auctionForm.bidIncrement}
          onChange={(v) => updateForm('bidIncrement', v)}
          placeholder="10"
        />
        <SubmitButton type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          Create Auction
        </SubmitButton>
      </CreateAuctionForm>

      <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1rem' }}>
        Active Auctions
      </h3>
      <AuctionsList>
        {auctions.map((auction) => (
          <AuctionCard
            key={auction.AUCTION_ID}
            $status={auction.STATUS || 'pending'}
          >
            <div className="info">
              <h4>{auction.ARTWORK_TITLE || 'Artwork'}</h4>
              <p>
                Current Bid: ${auction.CURRENT_BID || auction.STARTING_BID} •{' '}
                {auction.BID_COUNT || 0} bids
              </p>
            </div>
            <span className="status">{auction.STATUS || 'pending'}</span>
          </AuctionCard>
        ))}
        {auctions.length === 0 && (
          <p style={{ fontFamily: "'Lora', serif", fontStyle: 'italic', color: '#8D7B6E' }}>
            No auctions yet. Create your first one above.
          </p>
        )}
      </AuctionsList>
    </DashboardContainer>
  );
}

function AuctioneerDashboard() {
  const { user, loading } = useAuth();

  if (loading) return null;

  if (!user || (user.ROLE || user.role) !== 'auctioneer') {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <ScrollProgress />
      <Routes>
        <Route index element={<AuctioneerDashboardContent />} />
      </Routes>
    </>
  );
}

export default AuctioneerDashboard;