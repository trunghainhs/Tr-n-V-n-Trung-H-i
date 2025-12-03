import React, { useEffect, useRef } from 'react';

interface MathTextProps {
  text: string;
  className?: string;
}

declare global {
  interface Window {
    MathJax: any;
  }
}

const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (containerRef.current && window.MathJax) {
      // Reset content directly
      containerRef.current.innerHTML = text;
      // Ask MathJax to typeset the new content
      window.MathJax.typesetPromise([containerRef.current])
        .catch((err: any) => {
          // Silent fail or log if needed, often harmless reprocessing warning
          // console.warn('MathJax error:', err);
        });
    }
  }, [text]);

  return <span ref={containerRef} className={`inline-block ${className}`} />;
};

export default MathText;