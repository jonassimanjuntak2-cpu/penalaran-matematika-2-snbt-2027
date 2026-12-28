import React from 'react';

interface EnergyBorderProps {
  variant?: 'default' | 'stimulus' | 'correct' | 'wrong';
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}

export const EnergyBorder: React.FC<EnergyBorderProps> = ({
  variant = 'default',
  className = '',
  innerClassName = '',
  children,
}) => {
  const variantClass =
    variant === 'stimulus'
      ? 'energy-border-wrapper--stimulus'
      : variant === 'correct'
        ? 'energy-border-wrapper--correct'
        : variant === 'wrong'
          ? 'energy-border-wrapper--wrong'
          : '';

  return (
    <div className={`energy-border-wrapper ${variantClass} ${className}`}>
      <div className={`energy-border-inner ${innerClassName}`}>{children}</div>
    </div>
  );
};
