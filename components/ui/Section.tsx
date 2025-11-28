import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: 'dark' | 'darker' | 'accent';
}

export const Section: React.FC<SectionProps> = ({ 
  children, 
  id, 
  className = '', 
  background = 'dark' 
}) => {
  const bgStyles = {
    dark: 'bg-slate-900',
    darker: 'bg-slate-950',
    accent: 'bg-gradient-to-b from-slate-900 to-slate-950'
  };

  return (
    <section id={id} className={`py-16 md:py-24 ${bgStyles[background]} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
};