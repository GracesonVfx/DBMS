// client/src/components/LandingHero/LandingHero.jsx
import React, { useRef, useEffect } from 'react';
import styled from 'styled-components';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import NatureScene from './NatureScene';


const HeroContainer = styled.section`
  position: relative;
  height: 300vh;
  overflow: visible;
`;

const StickyWrapper = styled.div`
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

const CanvasWrapper = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  
  /* Create the dark sky/vignette effect over the flowers */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: linear-gradient(to bottom, 
      rgba(10, 15, 10, 0.85) 0%, 
      rgba(10, 15, 10, 0.4) 30%, 
      transparent 60%, 
      rgba(10, 15, 10, 0.2) 100%
    );
  }
`;

const ContentOverlay = styled(motion.div)`
  position: relative;
  z-index: 10;
  text-align: center;
  max-width: 900px;
  padding: 0 2rem;
`;

const HeroTitle = styled(motion.h1)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(3rem, 8vw, 7.5rem);
  font-weight: 800;
  color: ${({ theme }) => theme.colors.cream};
  line-height: 0.95;
  letter-spacing: -0.04em;
  text-shadow: 0 10px 40px rgba(0, 0, 0, 0.8), 0 2px 10px rgba(0,0,0,0.5);
  margin-bottom: 1.5rem;
  
  .italic {
    font-style: italic;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.goldLight};
  }
`;

const HeroSubtitle = styled(motion.p)`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: clamp(1rem, 2vw, 1.35rem);
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.8;
  font-style: italic;
  max-width: 600px;
  margin: 0 auto;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
`;

const ScrollIndicator = styled(motion.div)`
  position: absolute;
  bottom: 3rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  z-index: 10;
  
  .label {
    font-family: ${({ theme }) => theme.fonts.ui};
    font-size: 0.7rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: rgba(250, 245, 232, 0.5);
  }
  
  .line {
    width: 1px;
    height: 60px;
    background: linear-gradient(to bottom, rgba(250, 245, 232, 0.5), transparent);
    position: relative;
    overflow: hidden;
    
    &::after {
      content: '';
      position: absolute;
      top: -100%;
      left: 0;
      width: 100%;
      height: 100%;
      background: ${({ theme }) => theme.colors.gold};
      animation: scrollLine 2s ease-in-out infinite;
    }
  }
  
  @keyframes scrollLine {
    0% { top: -100%; }
    100% { top: 100%; }
  }
`;

function LandingHero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.6], [1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], ['0%', '-20%']);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const scrollProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <HeroContainer ref={containerRef}>
      <StickyWrapper>
        <CanvasWrapper>
          <Canvas
            camera={{ position: [0, 0, 8], fov: 60 }}
            gl={{ antialias: true, alpha: true }}
            dpr={[1, 2]}
          >
            <NatureScene scrollProgress={scrollProgress} />
          </Canvas>
        </CanvasWrapper>

        <ContentOverlay style={{ opacity, y, scale }}>
          <HeroTitle
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            Where Nature
            <br />
            Meets <span className="italic">Art</span>
          </HeroTitle>

          <HeroSubtitle
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            An immersive gallery experience connecting artists, collectors,
            and the timeless beauty of the natural world.
          </HeroSubtitle>
        </ContentOverlay>

        <ScrollIndicator
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{ opacity }}
        >
          <span className="label">Explore</span>
          <div className="line" />
        </ScrollIndicator>
      </StickyWrapper>
    </HeroContainer>
  );
}

export default LandingHero;