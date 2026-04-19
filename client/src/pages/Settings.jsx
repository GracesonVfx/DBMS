// client/src/pages/Settings.jsx
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import FormField from '../components/Forms/FormField';

const PageWrapper = styled.div`
  min-height: 100vh;
  padding: 8rem 2rem 4rem;
  background: ${({ theme }) => theme.colors.background};
`;

const Container = styled(motion.div)`
  max-width: 800px;
  margin: 0 auto;
  background: ${({ theme }) => theme.colors.paper};
  padding: 3rem;
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadows.md};
  border: 1px solid ${({ theme }) => theme.colors.sand};
`;

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2.5rem;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 2rem;
  border-bottom: 2px solid ${({ theme }) => theme.colors.gold};
  padding-bottom: 0.5rem;
  display: inline-block;
`;

const SectionTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.textLight};
  margin: 2rem 0 1rem;
`;

const FormGrid = styled.div`
  display: grid;
  gap: 1.5rem;
  grid-template-columns: 1fr 1fr;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const FullWidth = styled.div`
  grid-column: 1 / -1;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid ${({ theme }) => theme.colors.sand};
  justify-content: space-between;
`;

const SaveButton = styled(motion.button)`
  padding: 0.8rem 2rem;
  font-family: ${({ theme }) => theme.fonts.ui};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.black};
  background: ${({ theme }) => theme.colors.gold};
  border: none;
  border-radius: 8px;
  cursor: pointer;
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const DeleteButton = styled(motion.button)`
  padding: 0.8rem 2rem;
  font-family: ${({ theme }) => theme.fonts.ui};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.white};
  background: ${({ theme }) => theme.colors.error};
  border: none;
  border-radius: 8px;
  cursor: pointer;
`;

function Settings() {
  const { user, profile, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    bio: '',
    studioName: '',
    specialization: '',
    portfolioUrl: '',
    yearsExperience: '',
    artistStatement: ''
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    setFormData({
      fullName: user.FULL_NAME || user.full_name || '',
      phone: user.PHONE || user.phone || '',
      bio: user.BIO || user.bio || '',
      studioName: profile?.STUDIO_NAME || profile?.studio_name || '',
      specialization: profile?.SPECIALIZATION || profile?.specialization || '',
      portfolioUrl: profile?.PORTFOLIO_URL || profile?.portfolio_url || '',
      yearsExperience: profile?.YEARS_EXPERIENCE || profile?.years_experience || '',
      artistStatement: profile?.ARTIST_STATEMENT || profile?.artist_statement || ''
    });
  }, [user, profile, navigate]);

  const handleUpdate = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await updateUser(formData);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error('Failed to update profile');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to deactivate your account? This action cannot be easily undone.')) {
      try {
        await api.deleteAccount();
        toast.success('Account deactivated');
        logout();
        navigate('/');
      } catch (err) {
        toast.error('Failed to deactivate account');
      }
    }
  };

  if (!user) return null;

  const isArtist = (user.ROLE || user.role) === 'artist';

  return (
    <PageWrapper>
      <Container
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Title>Account Settings</Title>
        <form onSubmit={handleSave}>
          <SectionTitle>Basic Information</SectionTitle>
          <FormGrid>
            <FormField
              label="Full Name"
              value={formData.fullName}
              onChange={v => handleUpdate('fullName', v)}
              required
            />
            <FormField
              label="Phone Number"
              value={formData.phone}
              onChange={v => handleUpdate('phone', v)}
            />
            <FullWidth>
              <FormField
                label="Bio"
                type="textarea"
                value={formData.bio}
                onChange={v => handleUpdate('bio', v)}
              />
            </FullWidth>
          </FormGrid>

          {isArtist && (
            <>
              <SectionTitle>Artist Profile</SectionTitle>
              <FormGrid>
                <FormField
                  label="Studio Name"
                  value={formData.studioName}
                  onChange={v => handleUpdate('studioName', v)}
                />
                <FormField
                  label="Specialization"
                  value={formData.specialization}
                  onChange={v => handleUpdate('specialization', v)}
                />
                <FormField
                  label="Portfolio URL"
                  value={formData.portfolioUrl}
                  onChange={v => handleUpdate('portfolioUrl', v)}
                />
                <FormField
                  label="Years of Experience"
                  type="number"
                  value={formData.yearsExperience}
                  onChange={v => handleUpdate('yearsExperience', v)}
                />
                <FullWidth>
                  <FormField
                    label="Artist Statement"
                    type="textarea"
                    value={formData.artistStatement}
                    onChange={v => handleUpdate('artistStatement', v)}
                  />
                </FullWidth>
              </FormGrid>
            </>
          )}

          <ButtonGroup>
            <DeleteButton type="button" onClick={handleDeleteAccount}>
              Deactivate Account
            </DeleteButton>
            <SaveButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </SaveButton>
          </ButtonGroup>
        </form>
      </Container>
    </PageWrapper>
  );
}

export default Settings;
