// client/src/pages/Login.jsx
import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import FormField from '../components/Forms/FormField';

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6rem 2rem 2rem;
  background: ${({ theme }) => theme.colors.background};
`;

const FormContainer = styled(motion.div)`
  width: 100%;
  max-width: 480px;
  background: ${({ theme }) => theme.colors.paper};
  padding: 3rem;
  border-radius: ${({ theme }) => theme.radii.lg};
  box-shadow: ${({ theme }) => theme.shadows.lg};
  border: 1px solid ${({ theme }) => theme.colors.sand};
`;

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2.5rem;
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  margin-bottom: 0.5rem;
  
  span {
    color: ${({ theme }) => theme.colors.gold};
  }
`;

const Subtitle = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  color: ${({ theme }) => theme.colors.textMuted};
  text-align: center;
  margin-bottom: 2.5rem;
`;

const SubmitButton = styled(motion.button)`
  width: 100%;
  padding: 1rem;
  margin-top: 2rem;
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.black};
  background: ${({ theme }) => theme.colors.gold};
  border: none;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: ${({ theme }) => theme.shadows.glow};
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const LinkText = styled.p`
  text-align: center;
  margin-top: 1.5rem;
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textMuted};
  
  a {
    color: ${({ theme }) => theme.colors.gold};
    text-decoration: none;
    font-weight: 500;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const data = await login(formData);
      toast.success('Welcome back!');
      const role = data.user.ROLE || data.user.role;
      navigate(`/${role}`);
    } catch (err) {
      toast.error(err.message || 'Login failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageWrapper>
      <FormContainer
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Title>Welcome <span>Back</span></Title>
        <Subtitle>Sign in to Chromatique Gallery</Subtitle>
        
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <FormField
              label="Email"
              type="email"
              value={formData.email}
              onChange={(v) => updateField('email', v)}
              placeholder="your@email.com"
              required
            />
            <FormField
              label="Password"
              type="password"
              value={formData.password}
              onChange={(v) => updateField('password', v)}
              placeholder="Enter your password"
              required
            />
          </div>
          
          <SubmitButton
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
            whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
          >
            {isSubmitting ? 'Signing In...' : 'Sign In'}
          </SubmitButton>
        </form>
        
        <LinkText>
          Don't have an account? <Link to="/register">Create one here</Link>
        </LinkText>
      </FormContainer>
    </PageWrapper>
  );
}

export default Login;
