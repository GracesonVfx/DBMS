// client/src/components/Navigation/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const Nav = styled(motion.nav)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1.25rem 2.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  background: ${({ $scrolled }) =>
    $scrolled ? 'rgba(250, 245, 232, 0.92)' : 'transparent'};
  backdrop-filter: ${({ $scrolled }) => ($scrolled ? 'blur(20px)' : 'none')};
  border-bottom: ${({ $scrolled }) =>
    $scrolled ? '1px solid rgba(45, 80, 22, 0.1)' : 'none'};
`;

const Logo = styled(Link)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.75rem;
  font-weight: 700;
  color: ${({ theme, $scrolled }) =>
    $scrolled ? theme.colors.forest : theme.colors.cream};
  letter-spacing: -0.03em;
  text-decoration: none;
  
  span {
    color: ${({ theme }) => theme.colors.gold};
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const NavLink = styled(Link)`
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.9rem;
  font-weight: 500;
  color: ${({ theme, $scrolled }) =>
    $scrolled ? theme.colors.text : theme.colors.cream};
  text-decoration: none;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background: ${({ theme }) => theme.colors.gold};
    transition: width 0.3s ease;
  }
  
  &:hover::after {
    width: 100%;
  }
`;

const AuthButton = styled(motion.button)`
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 0.6rem 1.5rem;
  border-radius: 100px;
  border: 2px solid ${({ theme }) => theme.colors.gold};
  background: transparent;
  color: ${({ theme, $scrolled }) =>
    $scrolled ? theme.colors.forest : theme.colors.cream};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${({ theme }) => theme.colors.gold};
    color: ${({ theme }) => theme.colors.white};
  }
`;

const UserBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  
  .user-info {
    text-align: right;
    
    .name {
      font-family: ${({ theme }) => theme.fonts.heading};
      font-size: 0.95rem;
      font-weight: 600;
      color: ${({ theme, $scrolled }) =>
        $scrolled ? theme.colors.bark : theme.colors.cream};
    }
    .role {
      font-family: ${({ theme }) => theme.fonts.ui};
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: ${({ theme }) => theme.colors.gold};
    }
  }
`;

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getDashboardPath = () => {
    if (!user) return '/';
    const role = user.ROLE || user.role;
    return `/${role}`;
  };

  return (
    <Nav
      $scrolled={scrolled}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <Logo to="/" $scrolled={scrolled}>
        Chromatique<span>.</span>
      </Logo>

      <NavLinks>
        {user && (
          <>
            <NavLink to={getDashboardPath()} $scrolled={scrolled}>
              Dashboard
            </NavLink>
            <NavLink to="/settings" $scrolled={scrolled}>
              Settings
            </NavLink>
          </>
        )}

        {user ? (
          <>
            <UserBadge $scrolled={scrolled}>
              <div className="user-info">
                <div className="name">{user.FULL_NAME || user.full_name}</div>
                <div className="role">{user.ROLE || user.role}</div>
              </div>
            </UserBadge>
            <AuthButton
              $scrolled={scrolled}
              onClick={() => { logout(); navigate('/'); }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Sign Out
            </AuthButton>
          </>
        ) : (
          <>
            <NavLink to="/login" $scrolled={scrolled} style={{ marginRight: '1rem' }}>
              Sign In
            </NavLink>
            <AuthButton
              $scrolled={scrolled}
              onClick={() => navigate('/register')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Join Gallery
            </AuthButton>
          </>
        )}
      </NavLinks>
    </Nav>
  );
}

export default Navbar;