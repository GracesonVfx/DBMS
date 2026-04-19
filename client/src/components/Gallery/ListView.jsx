// client/src/components/Gallery/ListView.jsx
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const List = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 0 4rem;
  max-width: 900px;
  margin: 0 auto;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 0 1.5rem;
  }
`;

const ListItem = styled(motion.div)`
  display: flex;
  gap: 1.5rem;
  padding: 1.25rem;
  background: ${({ theme }) => theme.colors.white};
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.colors.sand};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.md};
    border-color: ${({ theme }) => theme.colors.sage};
    transform: translateX(4px);
  }
`;

const ItemImage = styled.img`
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
`;

const ItemInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const ItemTitle = styled.h4`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.15rem;
  color: ${({ theme }) => theme.colors.bark};
  margin-bottom: 0.25rem;
`;

const ItemArtist = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.85rem;
  font-style: italic;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const ItemMeta = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
  
  span {
    font-family: ${({ theme }) => theme.fonts.ui};
    font-size: 0.75rem;
    color: ${({ theme }) => theme.colors.sage};
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
`;

const ItemPrice = styled.div`
  display: flex;
  align-items: center;
  flex-shrink: 0;
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 1.1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.gold};
`;

function ListView({ artworks = [], onArtworkClick }) {
  return (
    <List
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
    >
      {artworks.map((artwork) => {
        const id = artwork.ARTWORK_ID || artwork.artwork_id;
        const title = artwork.TITLE || artwork.title;
        const artist = artwork.ARTIST_NAME || artwork.artist_name;
        const medium = artwork.MEDIUM || artwork.medium;
        const dims = artwork.DIMENSIONS || artwork.dimensions;
        const price = artwork.STARTING_PRICE || artwork.starting_price;
        const image = artwork.THUMBNAIL_PATH || artwork.IMAGE_PATH ||
          artwork.thumbnail_path || artwork.image_path;

        return (
          <ListItem
            key={id}
            onClick={() => onArtworkClick?.(artwork)}
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
              },
            }}
          >
            <ItemImage src={image} alt={title} />
            <ItemInfo>
              <ItemTitle>{title}</ItemTitle>
              <ItemArtist>{artist}</ItemArtist>
              <ItemMeta>
                {medium && <span>{medium}</span>}
                {dims && <span>{dims}</span>}
              </ItemMeta>
            </ItemInfo>
            {price && <ItemPrice>${parseFloat(price).toLocaleString()}</ItemPrice>}
          </ListItem>
        );
      })}
    </List>
  );
}

export default ListView;