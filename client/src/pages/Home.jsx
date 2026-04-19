// client/src/pages/Home.jsx
import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import LandingHero from '../components/LandingHero/LandingHero';
import ScrollReveal from '../components/LandingHero/ScrollReveal';
import RegistrationForm from '../components/Forms/RegistrationForm';
import ScrollProgress from '../components/Shared/ScrollProgress';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useIntersection } from '../hooks/useIntersection';

const PageWrapper = styled.div`
  position: relative;
`;

const FeaturesSection = styled.section`
  padding: 6rem 4rem;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: 4rem 1.5rem;
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
  margin-top: 3rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const FeatureCard = styled(motion.div)`
  text-align: center;
  padding: 2.5rem 2rem;
  
  .number {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 3.5rem;
    font-weight: 800;
    color: rgba(45, 80, 22, 0.08);
    line-height: 1;
    margin-bottom: 1rem;
  }
  
  h3 {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.5rem;
    color: ${({ theme }) => theme.colors.bark};
    margin-bottom: 0.75rem;
  }
  
  p {
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 0.95rem;
    color: ${({ theme }) => theme.colors.textMuted};
    line-height: 1.7;
  }
`;

const SectionTitle = styled(motion.h2)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.bark};
  text-align: center;
  
  .accent {
    color: ${({ theme }) => theme.colors.moss};
    font-style: italic;
  }
`;

const Footer = styled.footer`
  padding: 3rem 4rem;
  background: ${({ theme }) => theme.colors.bark};
  text-align: center;
  
  p {
    font-family: ${({ theme }) => theme.fonts.ui};
    font-size: 0.85rem;
    color: rgba(250, 245, 232, 0.5);
  }
  
  .logo {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 1.5rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.cream};
    margin-bottom: 0.5rem;
    
    span { color: ${({ theme }) => theme.colors.gold}; }
  }
`;

function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { ref: featuresRef, hasIntersected } = useIntersection({ threshold: 0.2, once: true });

  // If user is logged in, they can still view the landing page
  // but we can show a CTA to go to their dashboard

  return (
    <PageWrapper>
      <ScrollProgress />
      <LandingHero />

      {/* Scroll-reveal form section */}
      <ScrollReveal>
        {user ? (
          <motion.div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <p style={{ fontFamily: "'Lora', serif", fontSize: '1.1rem', marginBottom: '1rem' }}>
              Welcome back, {user.FULL_NAME || user.full_name}
            </p>
            <motion.button
              onClick={() => navigate(`/${user.ROLE || user.role}`)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                padding: '0.8rem 2rem',
                borderRadius: '8px',
                border: 'none',
                background: 'linear-gradient(135deg, #1B4332, #2D5016)',
                color: '#FAF5E8',
                cursor: 'pointer',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Go to Dashboard →
            </motion.button>
          </motion.div>
        ) : (
          <RegistrationForm />
        )}
      </ScrollReveal>

      {/* Features section */}
      <FeaturesSection ref={featuresRef}>
        <SectionTitle
          initial={{ opacity: 0, y: 30 }}
          animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          A Gallery <span className="accent">Reimagined</span>
        </SectionTitle>

        <FeaturesGrid>
          {[
            {
              num: '01',
              title: 'Immersive Display',
              desc: 'Every artwork is presented in a realistic 3D frame, bringing gallery-quality presentation to your screen.',
            },
            {
              num: '02',
              title: 'Seamless Auctions',
              desc: 'Real-time bidding with transparent processes. Every auction tells a story of connection between creator and collector.',
            },
            {
              num: '03',
              title: 'Artist-First',
              desc: 'We celebrate the artists. Personal galleries, detailed profiles, and direct connections with admirers of their work.',
            },
          ].map((feature, i) => (
            <FeatureCard
              key={feature.num}
              initial={{ opacity: 0, y: 40 }}
              animate={hasIntersected ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
            >
              <div className="number">{feature.num}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </FeatureCard>
          ))}
        </FeaturesGrid>
      </FeaturesSection>

      <Footer>
        <div className="logo">Chromatique<span>.</span></div>
        <p>© 2024 Chromatique Gallery. A fine art experience.</p>
      </Footer>
    </PageWrapper>
  );
}

export default Home;