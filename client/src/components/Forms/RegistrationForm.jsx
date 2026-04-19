// client/src/components/Forms/RegistrationForm.jsx
import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import RoleSelection from '../RoleSelection/RoleSelection';
import ArtistForm from './ArtistForm';
import AuctioneerForm from './AuctioneerForm';
import BidderForm from './BidderForm';
import FormField from './FormField';

const FormContainer = styled(motion.div)`
  max-width: 700px;
  margin: 0 auto;
`;

const StepIndicator = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2.5rem;
`;

const Step = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  .number {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: ${({ theme }) => theme.fonts.ui};
    font-size: 0.8rem;
    font-weight: 600;
    background: ${({ $active, $completed, theme }) =>
      $completed ? theme.colors.moss : $active ? theme.colors.gold : theme.colors.sand};
    color: ${({ $active, $completed, theme }) =>
      $active || $completed ? theme.colors.white : theme.colors.textMuted};
    transition: all 0.3s ease;
  }
  
  .label {
    font-family: ${({ theme }) => theme.fonts.ui};
    font-size: 0.8rem;
    font-weight: 500;
    color: ${({ $active, theme }) =>
      $active ? theme.colors.bark : theme.colors.textMuted};
  }
`;

const StepDivider = styled.div`
  width: 40px;
  height: 2px;
  background: ${({ $completed, theme }) =>
    $completed ? theme.colors.moss : theme.colors.sand};
  transition: background 0.3s ease;
`;

const BaseFields = styled(motion.div)`
  display: grid;
  gap: 1.25rem;
  margin-top: 2rem;
`;

const FieldRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const SubmitButton = styled(motion.button)`
  width: 100%;
  padding: 1rem 2rem;
  margin-top: 2rem;
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.cream};
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.forest}, ${({ theme }) => theme.colors.moss});
  border: none;
  border-radius: 8px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, ${({ theme }) => theme.colors.moss}, ${({ theme }) => theme.colors.mossLight});
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  &:hover::before {
    opacity: 1;
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  span {
    position: relative;
    z-index: 1;
  }
`;

const BackButton = styled(motion.button)`
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
  background: none;
  border: none;
  cursor: pointer;
  margin-top: 1rem;
  
  &:hover {
    color: ${({ theme }) => theme.colors.bark};
  }
`;

const stepVariants = {
  enter: { opacity: 0, x: 50 },
  center: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, x: -50, transition: { duration: 0.3 } },
};

function RegistrationForm() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
    phone: '',
    governmentId: '',
    bio: '',
    // Artist fields
    studioName: '',
    specialization: '',
    portfolioUrl: '',
    yearsExperience: '',
    artistStatement: '',
  });

  const navigate = useNavigate();
  const { register } = useAuth();

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await register({ ...formData, role });
      toast.success('Welcome to Chromatique Gallery!');
      navigate(`/${role}`);
    } catch (err) {
      toast.error(err.message || 'Registration failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = ['Choose Role', 'Basic Info', 'Details'];

  return (
    <FormContainer>
      <StepIndicator>
        {steps.map((label, i) => (
          <React.Fragment key={label}>
            {i > 0 && <StepDivider $completed={step > i} />}
            <Step $active={step === i + 1} $completed={step > i + 1}>
              <div className="number">{step > i + 1 ? '✓' : i + 1}</div>
              <span className="label">{label}</span>
            </Step>
          </React.Fragment>
        ))}
      </StepIndicator>

      <form onSubmit={handleSubmit}>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <RoleSelection onSelectRole={handleRoleSelect} selectedRole={role} />
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <BaseFields>
                <FormField
                  label="Full Name"
                  value={formData.fullName}
                  onChange={(v) => updateField('fullName', v)}
                  placeholder="Your full name"
                  required
                />
                <FieldRow>
                  <FormField
                    label="Username"
                    value={formData.username}
                    onChange={(v) => updateField('username', v)}
                    placeholder="Choose a username"
                    required
                  />
                  <FormField
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={(v) => updateField('email', v)}
                    placeholder="your@email.com"
                    required
                  />
                </FieldRow>
                <FormField
                  label="Password"
                  type="password"
                  value={formData.password}
                  onChange={(v) => updateField('password', v)}
                  placeholder="Minimum 8 characters"
                  required
                />
                <FieldRow>
                  <FormField
                    label="Phone"
                    value={formData.phone}
                    onChange={(v) => updateField('phone', v)}
                    placeholder="+1 (555) 000-0000"
                  />
                  <FormField
                    label="Government ID"
                    value={formData.governmentId}
                    onChange={(v) => updateField('governmentId', v)}
                    placeholder="ID number"
                  />
                </FieldRow>
                <FormField
                  label="Bio"
                  type="textarea"
                  value={formData.bio}
                  onChange={(v) => updateField('bio', v)}
                  placeholder="Tell us about yourself..."
                />
              </BaseFields>

              <SubmitButton
                type="button"
                onClick={() => setStep(3)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Continue →</span>
              </SubmitButton>
              <BackButton type="button" onClick={() => setStep(1)}>
                ← Change Role
              </BackButton>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {role === 'artist' && (
                <ArtistForm formData={formData} updateField={updateField} />
              )}
              {role === 'auctioneer' && (
                <AuctioneerForm formData={formData} updateField={updateField} />
              )}
              {role === 'bidder' && (
                <BidderForm formData={formData} updateField={updateField} />
              )}

              <SubmitButton
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              >
                <span>{isSubmitting ? 'Creating Account...' : 'Join Chromatique Gallery'}</span>
              </SubmitButton>
              <BackButton type="button" onClick={() => setStep(2)}>
                ← Back to Basic Info
              </BackButton>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </FormContainer>
  );
}

export default RegistrationForm;