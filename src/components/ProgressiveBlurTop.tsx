import React from 'react';

interface ProgressiveBlurTopProps {
  enabled: boolean;
}

/**
 * Lightweight single-pass progressive top blur + canvas fade so scrolled content
 * softens cleanly behind the top navigation bar without mobile overdraw.
 */
export const ProgressiveBlurTop: React.FC<ProgressiveBlurTopProps> = ({ enabled }) => {
  return (
    <>
      {enabled && <div className="progressive-blur-top" aria-hidden="true" />}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 h-20 sm:h-24 z-40 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(5,5,6,0.90) 0%, rgba(5,5,6,0.48) 56%, rgba(5,5,6,0) 100%)',
        }}
      />
    </>
  );
};
