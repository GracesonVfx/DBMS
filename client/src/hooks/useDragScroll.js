// client/src/hooks/useDragScroll.js
import { useRef, useCallback, useEffect, useState } from 'react';

export function useDragScroll() {
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    velocity: 0,
    lastX: 0,
    lastTime: 0,
    animationId: null,
  });

  const handleMouseDown = useCallback((e) => {
    const el = containerRef.current;
    if (!el) return;

    setIsDragging(true);
    dragState.current.isDown = true;
    dragState.current.startX = e.pageX - el.offsetLeft;
    dragState.current.scrollLeft = el.scrollLeft;
    dragState.current.lastX = e.pageX;
    dragState.current.lastTime = Date.now();
    dragState.current.velocity = 0;

    if (dragState.current.animationId) {
      cancelAnimationFrame(dragState.current.animationId);
    }

    el.style.cursor = 'grabbing';
    el.style.userSelect = 'none';
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (!dragState.current.isDown) return;
    e.preventDefault();

    const el = containerRef.current;
    if (!el) return;

    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.5;
    el.scrollLeft = dragState.current.scrollLeft - walk;

    // Calculate velocity for momentum
    const now = Date.now();
    const dt = now - dragState.current.lastTime;
    if (dt > 0) {
      dragState.current.velocity = (e.pageX - dragState.current.lastX) / dt;
    }
    dragState.current.lastX = e.pageX;
    dragState.current.lastTime = now;
  }, []);

  const handleMouseUp = useCallback(() => {
    dragState.current.isDown = false;
    setIsDragging(false);

    const el = containerRef.current;
    if (!el) return;

    el.style.cursor = 'grab';
    el.style.userSelect = '';

    // Momentum scrolling
    let velocity = dragState.current.velocity * 100;
    const friction = 0.95;

    function momentumScroll() {
      if (Math.abs(velocity) < 0.5) return;

      el.scrollLeft -= velocity;
      velocity *= friction;
      dragState.current.animationId = requestAnimationFrame(momentumScroll);
    }

    momentumScroll();
  }, []);

  // Touch support
  const handleTouchStart = useCallback((e) => {
    const el = containerRef.current;
    if (!el) return;

    dragState.current.isDown = true;
    dragState.current.startX = e.touches[0].pageX - el.offsetLeft;
    dragState.current.scrollLeft = el.scrollLeft;
    dragState.current.lastX = e.touches[0].pageX;
    dragState.current.lastTime = Date.now();

    if (dragState.current.animationId) {
      cancelAnimationFrame(dragState.current.animationId);
    }
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (!dragState.current.isDown) return;

    const el = containerRef.current;
    if (!el) return;

    const x = e.touches[0].pageX - el.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.5;
    el.scrollLeft = dragState.current.scrollLeft - walk;

    const now = Date.now();
    const dt = now - dragState.current.lastTime;
    if (dt > 0) {
      dragState.current.velocity = (e.touches[0].pageX - dragState.current.lastX) / dt;
    }
    dragState.current.lastX = e.touches[0].pageX;
    dragState.current.lastTime = now;
  }, []);

  const handleTouchEnd = useCallback(() => {
    dragState.current.isDown = false;

    const el = containerRef.current;
    if (!el) return;

    let velocity = dragState.current.velocity * 100;
    const friction = 0.95;

    function momentumScroll() {
      if (Math.abs(velocity) < 0.5) return;
      el.scrollLeft -= velocity;
      velocity *= friction;
      dragState.current.animationId = requestAnimationFrame(momentumScroll);
    }
    momentumScroll();
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    el.style.cursor = 'grab';

    el.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchmove', handleTouchMove, { passive: true });
    el.addEventListener('touchend', handleTouchEnd);

    return () => {
      el.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
      el.removeEventListener('touchend', handleTouchEnd);

      if (dragState.current.animationId) {
        cancelAnimationFrame(dragState.current.animationId);
      }
    };
  }, [handleMouseDown, handleMouseMove, handleMouseUp, handleTouchStart, handleTouchMove, handleTouchEnd]);

  return { containerRef, isDragging };
}