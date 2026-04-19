// client/src/components/Gallery/LayoutToggle.jsx
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiGrid, FiList, FiColumns } from 'react-icons/fi';

const ToggleContainer = styled.div`
  display: flex;
  background: ${({ theme }) => theme.colors.white};
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.colors.sand};
  overflow: hidden;
`;

const ToggleButton = styled(motion.button)`
  padding: 0.6rem 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.forest : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.cream : theme.colors.textMuted};
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${({ $active, theme }) =>
      $active ? theme.colors.forest : theme.colors.sandLight};
  }
  
  svg {
    width: 18px;
    height: 18px;
  }
`;

const layouts = [
  { id: 'horizontal', icon: FiColumns, label: 'Horizontal' },
  { id: 'grid', icon: FiGrid, label: 'Grid' },
  { id: 'list', icon: FiList, label: 'List' },
];

function LayoutToggle({ activeLayout, onLayoutChange }) {
  return (
    <ToggleContainer>
      {layouts.map(({ id, icon: Icon, label }) => (
        <ToggleButton
          key={id}
          $active={activeLayout === id}
          onClick={() => onLayoutChange(id)}
          whileTap={{ scale: 0.95 }}
          title={label}
        >
          <Icon />
        </ToggleButton>
      ))}
    </ToggleContainer>
  );
}

export default LayoutToggle;