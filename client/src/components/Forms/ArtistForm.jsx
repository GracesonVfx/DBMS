// client/src/components/Forms/ArtistForm.jsx
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import FormField from './FormField';

const ArtistFields = styled(motion.div)`
  display: grid;
  gap: 1.25rem;
`;

const SectionTitle = styled.h4`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.moss};
  margin-bottom: 0.5rem;
  
  &::after {
    content: '';
    display: block;
    width: 40px;
    height: 2px;
    background: ${({ theme }) => theme.colors.gold};
    margin-top: 0.5rem;
  }
`;

const FieldRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

function ArtistForm({ formData, updateField }) {
  return (
    <ArtistFields
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <SectionTitle>Artist Details</SectionTitle>
      <FormField
        label="Studio Name"
        value={formData.studioName}
        onChange={(v) => updateField('studioName', v)}
        placeholder="Your studio or brand name"
      />
      <FieldRow>
        <FormField
          label="Specialization"
          type="select"
          value={formData.specialization}
          onChange={(v) => updateField('specialization', v)}
          options={[
            { value: 'painting', label: 'Painting' },
            { value: 'sculpture', label: 'Sculpture' },
            { value: 'photography', label: 'Photography' },
            { value: 'digital', label: 'Digital Art' },
            { value: 'mixed_media', label: 'Mixed Media' },
            { value: 'printmaking', label: 'Printmaking' },
            { value: 'textile', label: 'Textile Art' },
            { value: 'other', label: 'Other' },
          ]}
        />
        <FormField
          label="Years of Experience"
          type="number"
          value={formData.yearsExperience}
          onChange={(v) => updateField('yearsExperience', v)}
          placeholder="e.g., 5"
        />
      </FieldRow>
      <FormField
        label="Portfolio URL"
        value={formData.portfolioUrl}
        onChange={(v) => updateField('portfolioUrl', v)}
        placeholder="https://your-portfolio.com"
      />
      <FormField
        label="Artist Statement"
        type="textarea"
        value={formData.artistStatement}
        onChange={(v) => updateField('artistStatement', v)}
        placeholder="Describe your artistic vision, inspirations, and the stories behind your work..."
      />
    </ArtistFields>
  );
}

export default ArtistForm;