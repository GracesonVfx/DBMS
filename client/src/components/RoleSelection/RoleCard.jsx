// client/src/components/RoleSelection/RoleCard.jsx
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Card = styled(motion.div)`
  position: relative;
  padding: 2rem 1.75rem;
  border-radius: 12px;
  border: 2px solid ${({ $isSelected, $accent, theme }) =>
    $isSelected ? $accent : theme.colors.sand};
  background: ${({ $isSelected, theme }) =>
    $isSelected ? 'rgba(45, 80, 22, 0.04)' : theme.colors.white};
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${({ $accent }) => $accent};
    transform: scaleX(${({ $isSelected }) => ($isSelected ? 1 : 0)});
    transition: transform 0.4s ease;
  }
  
  &:hover {
    border-color: ${({ $accent }) => $accent};
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.1);
    
    &::before {
      transform: scaleX(1);
    }
  }
`;

const IconWrapper = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${({ $accent }) => `${$accent}15`};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.25rem;
  
  svg {
    width: 22px;
    height: 22px;
    color: ${({ $accent }) => $accent};
  }
`;

const RoleTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.bark};
  margin-bottom: 0.25rem;
`;

const RoleSubtitle = styled.span`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.85rem;
  font-style: italic;
  color: ${({ $accent }) => $accent};
  display: block;
  margin-bottom: 0.75rem;
`;

const RoleDescription = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.7;
  margin-bottom: 1.25rem;
`;

const FeatureList = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const Feature = styled.li`
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 0.3rem 0.75rem;
  border-radius: 100px;
  background: ${({ $accent }) => `${$accent}12`};
  color: ${({ $accent }) => $accent};
`;

const SelectIndicator = styled(motion.div)`
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid ${({ $accent, $isSelected }) =>
    $isSelected ? $accent : '#D7CCC8'};
  display: flex;
  align-items: center;
  justify-content: center;
  
  &::after {
    content: '';
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${({ $accent }) => $accent};
    transform: scale(${({ $isSelected }) => ($isSelected ? 1 : 0)});
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
`;

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

function RoleCard({ role, isSelected, onSelect }) {
  const Icon = role.icon;

  return (
    <Card
      variants={cardVariants}
      $isSelected={isSelected}
      $accent={role.accent}
      onClick={onSelect}
      whileTap={{ scale: 0.98 }}
      layout
    >
      <SelectIndicator $accent={role.accent} $isSelected={isSelected} />
      <IconWrapper $accent={role.accent}>
        <Icon />
      </IconWrapper>
      <RoleTitle>{role.title}</RoleTitle>
      <RoleSubtitle $accent={role.accent}>{role.subtitle}</RoleSubtitle>
      <RoleDescription>{role.description}</RoleDescription>
      <FeatureList>
        {role.features.map((feature) => (
          <Feature key={feature} $accent={role.accent}>
            {feature}
          </Feature>
        ))}
      </FeatureList>
    </Card>
  );
}

export default RoleCard;