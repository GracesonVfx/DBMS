// client/src/components/Gallery/HorizontalScroll.jsx
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useDragScroll } from '../../hooks/useDragScroll';
import GalleryCard from './GalleryCard';

const ScrollContainer = styled.div`
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  display: flex;
  gap: 2rem;
  padding: 2rem 4rem;
  cursor: grab;
  
  /* Hide scrollbar but allow scrolling */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const CardWrapper = styled(motion.div)`
  flex-shrink: 0;
  width: 340px;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    width: 280px;
  }
`;

const EmptyState = styled.div`
  width: 100%;
  text-align: center;
  padding: 4rem 2rem;
  
  h3 {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.5rem;
    color: ${({ theme }) => theme.colors.bark};
    margin-bottom: 0.5rem;
  }
  
  p {
    font-family: ${({ theme }) => theme.fonts.body};
    font-style: italic;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

function HorizontalScroll({ artworks = [], onArtworkClick }) {
  const { containerRef, isDragging } = useDragScroll();

  if (artworks.length === 0) {
    return (
      <EmptyState>
        <h3>No Artworks Yet</h3>
        <p>Upload your first masterpiece to see it displayed here.</p>
      </EmptyState>
    );
  }

  return (
    <ScrollContainer ref={containerRef}>
      {artworks.map((artwork, index) => (
        <CardWrapper
          key={artwork.ARTWORK_ID || artwork.artwork_id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.6,
            delay: index * 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <GalleryCard
            artwork={artwork}
            onClick={() => !isDragging && onArtworkClick?.(artwork)}
            isDragging={isDragging}
          />
        </CardWrapper>
      ))}
    </ScrollContainer>
  );
}

export default HorizontalScroll;