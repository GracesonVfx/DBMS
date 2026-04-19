// client/src/components/Gallery/ArtistGallery.jsx
import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import HorizontalScroll from './HorizontalScroll';
import ArtworkUpload from '../Forms/ArtworkUpload';
import FramedArtworkViewer from '../ThreeD/FramedArtwork';

const GalleryContainer = styled.div`
  min-height: 100vh;
  padding-top: 100px;
`;

const Section = styled.section`
  padding: 2rem 0;
`;

const SectionHeader = styled.div`
  padding: 0 4rem;
  margin-bottom: 1rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 0 1.5rem;
  }
`;

const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.bark};
  
  .accent {
    color: ${({ theme }) => theme.colors.moss};
    font-style: italic;
    font-weight: 500;
  }
`;

const SectionSubtext = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.05rem;
  color: ${({ theme }) => theme.colors.textMuted};
  font-style: italic;
  margin-top: 0.5rem;
`;

const Divider = styled.div`
  width: 60px;
  height: 2px;
  background: ${({ theme }) => theme.colors.gold};
  margin: 1rem 0 2rem;
`;

const FrameViewerSection = styled(motion.div)`
  padding: 2rem 4rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 2rem 1.5rem;
  }
`;

const FrameViewerTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.bark};
  margin-bottom: 1rem;
  text-align: center;
`;

const UploadSection = styled.div`
  padding: 2rem 4rem;
  max-width: 800px;
  margin: 0 auto;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 2rem 1.5rem;
  }
`;

function ArtistGallery() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [artworks, setArtworks] = useState([]);
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [loading, setLoading] = useState(true);

  const userId = user?.USER_ID || user?.user_id;

  const fetchArtworks = useCallback(async () => {
    if (!userId) return;
    try {
      const data = await api.getArtistArtworks(userId);
      setArtworks(data.artworks);
    } catch (err) {
      console.error('Failed to load artworks:', err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchArtworks();
  }, [fetchArtworks]);

  const handleUploadSuccess = (newArtwork) => {
    setArtworks((prev) => [newArtwork, ...prev]);
    setSelectedArtwork(newArtwork);
  };

  const handleArtworkClick = (artwork) => {
    setSelectedArtwork(artwork);
  };

  return (
    <GalleryContainer>
      {/* Upload Section */}
      <Section>
        <SectionHeader>
          <SectionTitle>
            Upload <span className="accent">Artwork</span>
          </SectionTitle>
          <SectionSubtext>Share your latest creation with the world</SectionSubtext>
          <Divider />
        </SectionHeader>
        <UploadSection>
          <ArtworkUpload onUploadSuccess={handleUploadSuccess} />
        </UploadSection>
      </Section>

      {/* 3D Frame Viewer for selected artwork */}
      {selectedArtwork && (
        <FrameViewerSection
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <FrameViewerTitle>
            "{selectedArtwork.TITLE || selectedArtwork.title}" — In Frame
          </FrameViewerTitle>
          <FramedArtworkViewer
            imageUrl={selectedArtwork.IMAGE_PATH || selectedArtwork.image_path}
            height="500px"
          />
        </FrameViewerSection>
      )}

      {/* Artist's Gallery */}
      <Section>
        <SectionHeader>
          <SectionTitle>
            Your <span className="accent">Gallery</span>
          </SectionTitle>
          <SectionSubtext>
            {artworks.length > 0
              ? `${artworks.length} artwork${artworks.length !== 1 ? 's' : ''} in your collection`
              : 'Your gallery awaits its first masterpiece'}
          </SectionSubtext>
          <Divider />
        </SectionHeader>

        <HorizontalScroll
          artworks={artworks}
          onArtworkClick={handleArtworkClick}
        />
      </Section>
    </GalleryContainer>
  );
}

export default ArtistGallery;