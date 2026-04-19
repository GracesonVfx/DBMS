// client/src/pages/Register.jsx
import React from 'react';
import styled from 'styled-components';
import RegistrationForm from '../components/Forms/RegistrationForm';
import ScrollProgress from '../components/Shared/ScrollProgress';

const RegisterPage = styled.div`
  min-height: 100vh;
  padding: 120px 2rem 4rem;
  background: ${({ theme }) => theme.colors.parchment};
`;

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const PageTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.bark};
  text-align: center;
  margin-bottom: 0.5rem;
  
  .accent {
    color: ${({ theme }) => theme.colors.moss};
    font-style: italic;
  }
`;

const PageSubtitle = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 1.05rem;
  font-style: italic;
  color: ${({ theme }) => theme.colors.textMuted};
  text-align: center;
  margin-bottom: 3rem;
`;

function Register() {
  return (
    <RegisterPage>
      <ScrollProgress />
      <Container>
        <PageTitle>
          Join the <span className="accent">Gallery</span>
        </PageTitle>
        <PageSubtitle>
          Begin your journey in our community of artists, curators, and collectors.
        </PageSubtitle>
        <RegistrationForm />
      </Container>
    </RegisterPage>
  );
}

export default Register;