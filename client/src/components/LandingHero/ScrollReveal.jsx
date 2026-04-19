// client/src/components/LandingHero/ScrollReveal.jsx
import React, { useRef } from 'react';
import styled from 'styled-components';
import { motion, useScroll, useTransform } from 'framer-motion';

const RevealContainer = styled.section`
  position: relative;
  min-height: 200vh;
`;

const StickyReveal = styled.div`
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

const PaperScroll = styled(motion.div)`
  width: 90vw;
  max-width: 800px;
  background: ${({ theme }) => theme.colors.cream};
  border-radius: 8px;
  box-shadow: ${({ theme }) => theme.shadows.xl};
  overflow: hidden;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url('/textures/paper-texture.jpg');
    background-size: cover;
    opacity: 0.08;
    pointer-events: none;
  }
`;

const PaperContent = styled.div`
  padding: 3rem 3.5rem;
  position: relative;
  z-index: 1;
`;

const RevealTitle = styled(motion.h2)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2rem, 4vw, 3.5rem);
  color: ${({ theme }) => theme.colors.bark};
  margin-bottom: 0.75rem;
  font-weight: 700;
  
  .accent {
    color: ${({ theme }) => theme.colors.moss};
    font-style: italic;
  }
`;

const RevealSubtext = styled(motion.p)`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.textMuted};
  font-style: italic;
  margin-bottom: 2rem;
`;

const Divider = styled(motion.div)`
  width: 80px;
  height: 2px;
  background: ${({ theme }) => theme.colors.gold};
  margin: 1.5rem 0;
`;

function ScrollReveal({ children }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // "Rolling open" effect
  const height = useTransform(scrollYProgress, [0.1, 0.5], ['0vh', '85vh']);
  const opacity = useTransform(scrollYProgress, [0.1, 0.25], [0, 1]);
  const borderRadius = useTransform(scrollYProgress, [0.1, 0.4], ['50%', '8px']);
  const scale = useTransform(scrollYProgress, [0.1, 0.45], [0.7, 1]);
  const rotateX = useTransform(scrollYProgress, [0.1, 0.35], [15, 0]);

  return (
    <RevealContainer ref={containerRef}>
      <StickyReveal>
        <PaperScroll
          style={{
            height,
            opacity,
            borderRadius,
            scale,
            rotateX,
            perspective: '1200px',
          }}
        >
          <PaperContent>
            <RevealTitle>
              Begin Your <span className="accent">Journey</span>
            </RevealTitle>
            <Divider />
            <RevealSubtext>
              Choose your path in our gallery. Whether you create, curate, or collect — 
              every role tells a story.
            </RevealSubtext>
            {children}
          </PaperContent>
        </PaperScroll>
      </StickyReveal>
    </RevealContainer>
  );
}

export default ScrollReveal;