// client/src/styles/GlobalStyles.js
import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  :root {
    --color-moss: ${({ theme }) => theme.colors.moss};
    --color-forest: ${({ theme }) => theme.colors.forest};
    --color-parchment: ${({ theme }) => theme.colors.parchment};
    --color-gold: ${({ theme }) => theme.colors.gold};
    --color-bark: ${({ theme }) => theme.colors.bark};
    --color-text: ${({ theme }) => theme.colors.text};
  }

  html {
    font-size: 16px;
    scroll-behavior: auto; /* Lenis handles smooth scroll */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    font-family: ${({ theme }) => theme.fonts.body};
    color: ${({ theme }) => theme.colors.text};
    background-color: ${({ theme }) => theme.colors.parchment};
    line-height: 1.7;
    overflow-x: hidden;
    min-height: 100vh;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme.fonts.heading};
    line-height: 1.2;
    letter-spacing: -0.02em;
    color: ${({ theme }) => theme.colors.bark};
  }

  h1 { font-size: ${({ theme }) => theme.fontSizes['5xl']}; font-weight: 700; }
  h2 { font-size: ${({ theme }) => theme.fontSizes['4xl']}; font-weight: 600; }
  h3 { font-size: ${({ theme }) => theme.fontSizes['3xl']}; font-weight: 600; }
  h4 { font-size: ${({ theme }) => theme.fontSizes['2xl']}; font-weight: 500; }

  p {
    font-family: ${({ theme }) => theme.fonts.body};
    line-height: 1.8;
    color: ${({ theme }) => theme.colors.textLight};
  }

  a {
    text-decoration: none;
    color: ${({ theme }) => theme.colors.moss};
    transition: color ${({ theme }) => theme.transitions.fast};
    
    &:hover {
      color: ${({ theme }) => theme.colors.mossLight};
    }
  }

  button {
    font-family: ${({ theme }) => theme.fonts.ui};
    cursor: pointer;
    border: none;
    outline: none;
    background: none;
  }

  input, textarea, select {
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 1rem;
  }

  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  ::selection {
    background: ${({ theme }) => theme.colors.sage};
    color: ${({ theme }) => theme.colors.white};
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }
  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.linen};
  }
  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.sage};
    border-radius: 4px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.colors.moss};
  }

  /* Lenis smooth scroll */
  html.lenis, html.lenis body {
    height: auto;
  }
  .lenis.lenis-smooth {
    scroll-behavior: auto !important;
  }
  .lenis.lenis-smooth [data-lenis-prevent] {
    overscroll-behavior: contain;
  }
  .lenis.lenis-stopped {
    overflow: hidden;
  }
`;

export default GlobalStyles;