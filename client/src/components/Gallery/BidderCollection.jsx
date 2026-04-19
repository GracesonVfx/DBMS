// client/src/components/Gallery/BidderCollection.jsx
import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import HorizontalScroll from './HorizontalScroll';
import GridView from './GridView';
import ListView from './ListView';
import LayoutToggle from './LayoutToggle';
import FormField from '../Forms/FormField';

const CollectionContainer = styled.div`
  min-height: 100vh;
  padding-top: 100px;
`;

const Header = styled.div`
  padding: 2rem 4rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 2rem 1.5rem;
  }
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.bark};
  
  .accent {
    color: ${({ theme }) => theme.colors.moss};
    font-style: italic;
    font-weight: 500;
  }
`;

const Subtitle = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.textMuted};
  font-style: italic;
  margin-top: 0.5rem;
`;

const Controls = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 4rem;
  flex-wrap: wrap;
  gap: 1rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 1rem 1.5rem;
  }
`;

const SearchWrapper = styled.div`
  flex: 1;
  max-width: 400px;
`;

const FiltersRow = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  flex-wrap: wrap;
`;

const FilterChip = styled(motion.button)`
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 0.5rem 1rem;
  border-radius: 100px;
  border: 1px solid ${({ $active, theme }) =>
    $active ? theme.colors.moss : theme.colors.sand};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.moss : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.cream : theme.colors.textMuted};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: ${({ theme }) => theme.colors.moss};
  }
`;

const ResultCount = styled.span`
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const GalleryContent = styled.div`
  padding: 1.5rem 0 4rem;
`;

const categories = [
  { id: '', label: 'All' },
  { id: 'landscape', label: 'Landscape' },
  { id: 'portrait', label: 'Portrait' },
  { id: 'abstract', label: 'Abstract' },
  { id: 'nature', label: 'Nature' },
  { id: 'contemporary', label: 'Contemporary' },
];

function BidderCollection() {
  const navigate = useNavigate();
  const [artworks, setArtworks] = useState([]);
  const [layout, setLayout] = useState('grid');
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  const fetchArtworks = useCallback(async () => {
    setLoading(true);
    try {
      const params = { sort };
      if (category) params.category = category;
      if (search) params.search = search;

      const data = await api.getAllArtworks(params);
      setArtworks(data.artworks);
      setTotal(data.total);
    } catch (err) {
      console.error('Failed to fetch artworks:', err);
    } finally {
      setLoading(false);
    }
  }, [category, search, sort]);

  useEffect(() => {
    const debounce = setTimeout(fetchArtworks, 300);
    return () => clearTimeout(debounce);
  }, [fetchArtworks]);

  const handleArtworkClick = (artwork) => {
    const id = artwork.ARTWORK_ID || artwork.artwork_id;
    navigate(`/artwork/${id}`);
  };

  return (
    <CollectionContainer>
      <Header>
        <Title>
          The <span className="accent">Collection</span>
        </Title>
        <Subtitle>
          Discover extraordinary works from artists around the world
        </Subtitle>
      </Header>

      <Controls>
        <SearchWrapper>
          <FormField
            value={search}
            onChange={setSearch}
            placeholder="Search artworks, artists, styles..."
          />
        </SearchWrapper>
        <FiltersRow>
          {categories.map((cat) => (
            <FilterChip
              key={cat.id}
              $active={category === cat.id}
              onClick={() => setCategory(cat.id)}
              whileTap={{ scale: 0.95 }}
            >
              {cat.label}
            </FilterChip>
          ))}
        </FiltersRow>
        <FiltersRow>
          <ResultCount>{total} artwork{total !== 1 ? 's' : ''}</ResultCount>
          <LayoutToggle activeLayout={layout} onLayoutChange={setLayout} />
        </FiltersRow>
      </Controls>

      <GalleryContent>
        <AnimatePresence mode="wait">
          {layout === 'horizontal' && (
            <motion.div
              key="horizontal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <HorizontalScroll artworks={artworks} onArtworkClick={handleArtworkClick} />
            </motion.div>
          )}
          {layout === 'grid' && (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <GridView artworks={artworks} onArtworkClick={handleArtworkClick} />
            </motion.div>
          )}
          {layout === 'list' && (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ListView artworks={artworks} onArtworkClick={handleArtworkClick} />
            </motion.div>
          )}
        </AnimatePresence>
      </GalleryContent>
    </CollectionContainer>
  );
}

export default BidderCollection;