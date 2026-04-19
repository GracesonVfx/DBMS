// client/src/components/Gallery/GalleryCard.jsx
import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Card = styled(motion.div)`
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.md};
  cursor: pointer;
  user-select: none;
  
  &:hover .overlay {
    opacity: 1;
  }
  
  &:hover .image {
    transform: scale(1.05);
  }
`;

const ImageContainer = styled.div`
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
`;

const ArtImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
`;

const ImageOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(44, 24, 16, 0.8) 0%,
    rgba(44, 24, 16, 0.2) 40%,
    transparent 100%
  );
  opacity: 0;
  transition: opacity 0.4s ease;
  display: flex;
  align-items: flex-end;
  padding: 1.5rem;
`;

const OverlayText = styled.div`
  color: ${({ theme }) => theme.colors.cream};
  
  .view-label {
    font-family: ${({ theme }) => theme.fonts.ui};
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    opacity: 0.7;
  }
`;

const CardInfo = styled.div`
  padding: 1.25rem;
`;

const Title = styled.h4`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.bark};
  margin-bottom: 0.25rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Artist = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.85rem;
  font-style: italic;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 0.5rem;
`;

const MetaRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Medium = styled.span`
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.sage};
  padding: 0.2rem 0.6rem;
  background: rgba(143, 166, 142, 0.12);
  border-radius: 100px;
`;

const Price = styled.span`
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.9rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.gold};
`;

function GalleryCard({ artwork, onClick, isDragging }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const imageUrl = artwork.THUMBNAIL_PATH || artwork.IMAGE_PATH ||
    artwork.thumbnail_path || artwork.image_path;
  const title = artwork.TITLE || artwork.title;
  const artistName = artwork.ARTIST_NAME || artwork.artist_name || 'Unknown Artist';
  const medium = artwork.MEDIUM || artwork.medium;
  const price = artwork.STARTING_PRICE || artwork.starting_price;

  return (
    <Card
      onClick={() => !isDragging && onClick?.()}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      layout
    >
      <ImageContainer>
        <ArtImage
          className="image"
          src={imageUrl}
          alt={title}
          onLoad={() => setImageLoaded(true)}
          style={{ opacity: imageLoaded ? 1 : 0 }}
          draggable={false}
        />
        <ImageOverlay className="overlay">
          <OverlayText>
            <span className="view-label">View Artwork →</span>
          </OverlayText>
        </ImageOverlay>
      </ImageContainer>
      
      <CardInfo>
        <Title>{title}</Title>
        <Artist>{artistName}</Artist>
        <MetaRow>
          {medium && <Medium>{medium}</Medium>}
          {price && <Price>${parseFloat(price).toLocaleString()}</Price>}
        </MetaRow>
      </CardInfo>
    </Card>
  );
}

export default GalleryCard;