// client/src/components/Forms/BidderForm.jsx
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import FormField from './FormField';

const Fields = styled(motion.div)`
  display: grid;
  gap: 1.25rem;
`;

const SectionTitle = styled.h4`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.clay};
  
  &::after {
    content: '';
    display: block;
    width: 40px;
    height: 2px;
    background: ${({ theme }) => theme.colors.gold};
    margin-top: 0.5rem;
  }
`;

const InfoNote = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.9rem;
  font-style: italic;
  color: ${({ theme }) => theme.colors.textMuted};
  padding: 1rem;
  background: rgba(141, 110, 99, 0.06);
  border-left: 3px solid ${({ theme }) => theme.colors.clay};
  border-radius: 0 8px 8px 0;
`;

function BidderForm({ formData, updateField }) {
  return (
    <Fields initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <SectionTitle>Collector Preferences</SectionTitle>
      <InfoNote>
        Welcome, collector! Your account gives you full access to browse the gallery,
        discover artists, and participate in auctions.
      </InfoNote>
      <FormField
        label="Collecting Interests"
        type="textarea"
        value={formData.bio}
        onChange={(v) => updateField('bio', v)}
        placeholder="What types of art are you most drawn to? (e.g., landscapes, abstract, portraits...)"
      />
    </Fields>
  );
}

export default BidderForm;