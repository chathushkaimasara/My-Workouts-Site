import React from 'react';

interface ProgressiveBlurTopProps {
  enabled: boolean;
}

/**
 * Meng To: Progressive Blur skill — stepped 6-layer backdrop blur + subtle top canvas fade
 * so scrolled sections melt cleanly behind the minimalist top navigation bar.
 */
export const ProgressiveBlurTop: React.FC<ProgressiveBlurTopProps> = ({ enabled }) => {
  return (
    <>
      {enabled && (
        <div className="progressive-blur-top" aria-hidden="true">
          <div />
          <div />
          <div />
          <div />
          <div />
        </div>
      )}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 h-24 z-40 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(5,5,6,0.92) 0%, rgba(5,5,6,0.52) 56%, rgba(5,5,6,0) 100%)',
        }}
      />
    </>
  );
};
