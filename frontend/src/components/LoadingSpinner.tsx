import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex min-h-[120px] items-center justify-center">
      <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink/70 px-4 py-3 text-textLight shadow">
        <span className="h-3 w-3 animate-ping rounded-full bg-accent" />
        <span className="text-sm font-semibold">Loading...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
