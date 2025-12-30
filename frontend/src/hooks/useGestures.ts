import { useEffect, useRef, useState } from 'react';

interface GestureHandlers {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  onTap?: () => void;
  onLongPress?: () => void;
  onPinch?: (scale: number) => void;
}

interface TouchPoint {
  x: number;
  y: number;
  time: number;
}

export const useGestures = (handlers: GestureHandlers) => {
  const touchStart = useRef<TouchPoint | null>(null);
  const longPressTimer = useRef<number | null>(null);
  const initialDistance = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStart.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now(),
    };

    // Handle pinch start
    if (e.touches.length === 2 && handlers.onPinch) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      initialDistance.current = Math.sqrt(dx * dx + dy * dy);
    }

    // Long press detection
    if (handlers.onLongPress) {
      longPressTimer.current = window.setTimeout(() => {
        handlers.onLongPress?.();
      }, 500);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    // Cancel long press if moved
    if (longPressTimer.current) {
      window.clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }

    // Handle pinch
    if (e.touches.length === 2 && handlers.onPinch && initialDistance.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const scale = distance / initialDistance.current;
      handlers.onPinch(scale);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (longPressTimer.current) {
      window.clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }

    if (!touchStart.current) return;

    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    const deltaTime = Date.now() - touchStart.current.time;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    // Tap detection (short time, small distance)
    if (deltaTime < 200 && distance < 10 && handlers.onTap) {
      handlers.onTap();
      touchStart.current = null;
      return;
    }

    // Swipe detection
    const minSwipeDistance = 50;
    if (distance < minSwipeDistance) {
      touchStart.current = null;
      return;
    }

    const isHorizontal = Math.abs(deltaX) > Math.abs(deltaY);

    if (isHorizontal) {
      if (deltaX > 0 && handlers.onSwipeRight) {
        handlers.onSwipeRight();
      } else if (deltaX < 0 && handlers.onSwipeLeft) {
        handlers.onSwipeLeft();
      }
    } else {
      if (deltaY > 0 && handlers.onSwipeDown) {
        handlers.onSwipeDown();
      } else if (deltaY < 0 && handlers.onSwipeUp) {
        handlers.onSwipeUp();
      }
    }

    touchStart.current = null;
    initialDistance.current = null;
  };

  return {
    onTouchStart: handleTouchStart,
    onTouchMove: handleTouchMove,
    onTouchEnd: handleTouchEnd,
  };
};

// Hook for font size adjustment via pinch
export const usePinchZoom = (minSize: number = 12, maxSize: number = 24, initialSize: number = 16) => {
  const [fontSize, setFontSize] = useState(initialSize);
  const baseSize = useRef(initialSize);

  const handlePinch = (scale: number) => {
    const newSize = Math.min(Math.max(baseSize.current * scale, minSize), maxSize);
    setFontSize(newSize);
  };

  const resetZoom = () => {
    setFontSize(initialSize);
    baseSize.current = initialSize;
  };

  useEffect(() => {
    baseSize.current = fontSize;
  }, [fontSize]);

  return { fontSize, handlePinch, resetZoom };
};
