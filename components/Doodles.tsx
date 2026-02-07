import React from 'react';
import { DoodleProps } from '../types';

interface ThemedDoodleProps extends DoodleProps {
  isDark?: boolean;
}

export const StarDoodle: React.FC<ThemedDoodleProps> = ({ className, isDark }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={`w-16 h-16 fill-none ${isDark ? 'stroke-white/20' : 'stroke-black/20'} stroke-[2] animate-float ${className}`}
  >
    <path d="M50 10L60 40L90 40L65 60L75 90L50 70L25 90L35 60L10 40L40 40Z" />
  </svg>
);

export const SquiggleDoodle: React.FC<ThemedDoodleProps> = ({ className, isDark }) => (
  <svg 
    viewBox="0 0 100 40" 
    className={`w-32 h-10 fill-none ${isDark ? 'stroke-white/10' : 'stroke-black/10'} stroke-[2] animate-float-delayed ${className}`}
  >
    <path d="M10 20C20 10 30 30 40 20C50 10 60 30 70 20C80 10 90 30 100 20" />
  </svg>
);

export const CircleDoodle: React.FC<ThemedDoodleProps> = ({ className, isDark }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={`w-20 h-20 fill-none ${isDark ? 'stroke-white/10' : 'stroke-black/10'} stroke-[1.5] animate-float ${className}`}
  >
    <circle cx="50" cy="50" r="40" stroke-dasharray="6 6" />
  </svg>
);