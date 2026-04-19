// client/src/components/Forms/AuctioneerForm.jsx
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
  color: ${({ theme }) => theme.colors.gold};
  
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
  background: rgba(198, 153, 63, 0.06);
  border-left: 3px solid ${({ theme }) => theme.colors.gold};
  border-radius: 0 8px 8px 0;
`;

function AuctioneerForm({ formData, updateField }) {
  return (
    <Fields initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      <SectionTitle>Auctioneer Verification</SectionTitle>
      <InfoNote>
        As an auctioneer, you'll be verified before gaining access to auction management.
        Please ensure your Government ID is accurate.
      </InfoNote>
      <FormField
        label="Business Name (Optional)"
        value={formData.bio}
        onChange={(v) => updateField('bio', v)}
        placeholder="Your auction house or business name"
      />
    </Fields>
  );
}

export default AuctioneerForm;