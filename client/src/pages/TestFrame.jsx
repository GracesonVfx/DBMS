import React from 'react';
import styled from 'styled-components';
import FramedArtworkViewer from '../components/ThreeD/FramedArtwork';

const Container = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1a1a1a;
`;

export default function TestFrame() {
  return (
    <Container>
      <FramedArtworkViewer imageUrl="/textures/frame-normal.jpg" width="80vw" height="80vh" />
    </Container>
  );
}
