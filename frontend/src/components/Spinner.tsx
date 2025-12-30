import React from 'react';

interface SpinnerProps {
  size?: 'sm' | 'md';
}

const sizeMap: Record<NonNullable<SpinnerProps['size']>, string> = {
  sm: 'h-3 w-3',
  md: 'h-4 w-4',
};

const Spinner: React.FC<SpinnerProps> = ({ size = 'md' }) => {
  return (
    <span
      role="status"
      aria-live="polite"
      className={`${sizeMap[size]} animate-spin rounded-full border-2 border-white/60 border-t-transparent`}
    />
  );
};

export default Spinner;
