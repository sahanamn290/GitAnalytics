import React from 'react';

// This is a simplified version of a shadcn/ui Card component
// It provides a consistent container style for different sections of the UI.
// Updated for a "liquid glass" or "glassmorphism" effect.

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ className, children, ...props }) => {
  return (
    <div
      className={`rounded-2xl border border-border/60 bg-card/60 text-card-foreground shadow-lg shadow-black/5 backdrop-blur-xl ${className || ''}`}
      {...props}
    >
      {children}
    </div>
  );
};