// client/src/components/RoleSelection/RoleSelection.jsx
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiFeather, FiTrendingUp, FiHeart } from 'react-icons/fi';
import RoleCard from './RoleCard';

const RolesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-top: 2rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const roles = [
  {
    id: 'artist',
    title: 'Artist',
    subtitle: 'The Creator',
    description: 'Share your vision with the world. Upload your masterpieces and connect with collectors who appreciate your craft.',
    icon: FiFeather,
    accent: '#4A7A2B',
    features: ['Upload Artworks', 'Personal Gallery', '3D Frame Display'],
  },
  {
    id: 'auctioneer',
    title: 'Auctioneer',
    subtitle: 'The Curator',
    description: 'Orchestrate extraordinary auctions. Bring together remarkable art and passionate collectors.',
    icon: FiTrendingUp,
    accent: '#C6993F',
    features: ['Create Auctions', 'Manage Bids', 'Set Reserves'],
  },
  {
    id: 'bidder',
    title: 'Bidder',
    subtitle: 'The Collector',
    description: 'Discover extraordinary pieces. Browse curated collections and acquire art that speaks to your soul.',
    icon: FiHeart,
    accent: '#8D6E63',
    features: ['Browse Gallery', 'Place Bids', 'Collection Views'],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

function RoleSelection({ onSelectRole, selectedRole }) {
  return (
    <RolesGrid
      as={motion.div}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {roles.map((role) => (
        <RoleCard
          key={role.id}
          role={role}
          isSelected={selectedRole === role.id}
          onSelect={() => onSelectRole(role.id)}
        />
      ))}
    </RolesGrid>
  );
}

export default RoleSelection;