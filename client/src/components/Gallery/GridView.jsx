// client/src/components/Gallery/GridView.jsx
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import GalleryCard from './GalleryCard';

const Grid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  padding: 0 4rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    padding: 0 1.5rem;
    gap: 1.25rem;
  }
`;

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

function GridView({ artworks = [], onArtworkClick }) {
  return (
    <Grid variants={containerVariants} initial="hidden" animate="visible">
      {artworks.map((artwork) => (
        <motion.div key={artwork.ARTWORK_ID || artwork.artwork_id} variants={itemVariants}>
          <GalleryCard artwork={artwork} onClick={() => onArtworkClick?.(artwork)} />
        </motion.div>
      ))}
    </Grid>
  );
}

export default GridView;    