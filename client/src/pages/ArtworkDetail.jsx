// client/src/pages/ArtworkDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import FramedArtworkViewer from '../components/ThreeD/FramedArtwork';
import ScrollProgress from '../components/Shared/ScrollProgress';

const DetailPage = styled.div`
  min-height: 100vh;
  padding: 100px 4rem 4rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 100px 1.5rem 2rem;
  }
`;

const BackButton = styled(motion.button)`
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
  background: none;
  border: none;
  cursor: pointer;
  margin-bottom: 2rem;
  
  &:hover { color: ${({ theme }) => theme.colors.bark}; }
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ArtworkViewer = styled.div`
  border-radius: 16px;
  overflow: hidden;
  background: #1a1a1a;
`;

const InfoSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const ArtworkTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.bark};
  line-height: 1.1;
`;

const ArtistName = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.1rem;
  font-style: italic;
  color: ${({ theme }) => theme.colors.moss};
`;

const Description = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textLight};
  line-height: 1.8;
`;

const MetaGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`;

const MetaItem = styled.div`
  .label {
    font-family: ${({ theme }) => theme.fonts.ui};
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-bottom: 0.25rem;
  }
  .value {
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 0.95rem;
    color: ${({ theme }) => theme.colors.bark};
  }
`;

const PriceTag = styled.div`
  padding: 1.5rem;
  background: rgba(198, 153, 63, 0.06);
  border: 1px solid rgba(198, 153, 63, 0.2);
  border-radius: 12px;
  
  .label {
    font-family: ${({ theme }) => theme.fonts.ui};
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: ${({ theme }) => theme.colors.textMuted};
  }
  
  .price {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 2rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.gold};
    margin-top: 0.25rem;
  }
`;

const Divider = styled.div`
  width: 50px;
  height: 2px;
  background: ${({ theme }) => theme.colors.gold};
`;

function ArtworkDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [artwork, setArtwork] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArtwork() {
      try {
        const data = await api.getArtwork(id);
        setArtwork(data.artwork);
      } catch (err) {
        toast.error('Artwork not found');
        navigate(-1);
      } finally {
        setLoading(false);
      }
    }
    fetchArtwork();
  }, [id, navigate]);

  if (loading || !artwork) return null;

  const title = artwork.TITLE || artwork.title;
  const artist = artwork.ARTIST_NAME || artwork.artist_name;
  const description = artwork.DESCRIPTION || artwork.description;
  const medium = artwork.MEDIUM || artwork.medium;
  const dimensions = artwork.DIMENSIONS || artwork.dimensions;
  const year = artwork.YEAR_CREATED || artwork.year_created;
  const price = artwork.STARTING_PRICE || artwork.starting_price;
  const imagePath = artwork.IMAGE_PATH || artwork.image_path;
  const category = artwork.CATEGORY || artwork.category;

  return (
    <DetailPage>
      <ScrollProgress />
      <BackButton onClick={() => navigate(-1)} whileHover={{ x: -4 }}>
        ← Back to Gallery
      </BackButton>

      <ContentGrid>
        <ArtworkViewer>
          <FramedArtworkViewer imageUrl={imagePath} height="600px" />
        </ArtworkViewer>

        <InfoSection
          as={motion.div}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div>
            <ArtworkTitle>{title}</ArtworkTitle>
            <ArtistName>by {artist}</ArtistName>
          </div>

          <Divider />

          {description && <Description>{description}</Description>}

          <MetaGrid>
            {medium && (
              <MetaItem>
                <div className="label">Medium</div>
                <div className="value">{medium}</div>
              </MetaItem>
            )}
            {dimensions && (
              <MetaItem>
                <div className="label">Dimensions</div>
                <div className="value">{dimensions}</div>
              </MetaItem>
            )}
            {year && (
              <MetaItem>
                <div className="label">Year</div>
                <div className="value">{year}</div>
              </MetaItem>
            )}
            {category && (
              <MetaItem>
                <div className="label">Category</div>
                <div className="value" style={{ textTransform: 'capitalize' }}>
                  {category.replace('_', ' ')}
                </div>
              </MetaItem>
            )}
          </MetaGrid>

          {price && (
            <PriceTag>
              <div className="label">Starting Price</div>
              <div className="price">${parseFloat(price).toLocaleString()}</div>
            </PriceTag>
          )}
        </InfoSection>
      </ContentGrid>
    </DetailPage>
  );
}

export default ArtworkDetail;