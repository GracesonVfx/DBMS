// client/src/components/Shared/Loader.jsx
import React from 'react';
import styled, { keyframes } from 'styled-components';

const grow = keyframes`
  0%, 100% { transform: scaleY(0.4); opacity: 0.3; }
  50% { transform: scaleY(1); opacity: 1; }
`;

const LoaderWrapper = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.parchment};
  z-index: 9999;
`;

const Bars = styled.div`
  display: flex;
  gap: 4px;
  align-items: flex-end;
  height: 40px;
`;

const Bar = styled.div`
  width: 4px;
  height: 100%;
  background: ${({ theme }) => theme.colors.moss};
  border-radius: 2px;
  animation: ${grow} 1s ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay}s;
  transform-origin: bottom;
`;

const LoaderText = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.9rem;
  font-style: italic;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 1.5rem;
`;

function Loader() {
  return (
    <LoaderWrapper>
      <Bars>
        {[0, 0.15, 0.3, 0.45, 0.6].map((delay, i) => (
          <Bar key={i} $delay={delay} />
        ))}
      </Bars>
      <LoaderText>Preparing the gallery...</LoaderText>
    </LoaderWrapper>
  );
}

export default Loader;