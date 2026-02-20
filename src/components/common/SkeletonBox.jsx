import React from 'react';
import { THEME_MIDNIGHT } from '../../theme';

const SkeletonBox = ({ className = '' }) => (
  // Updated to 'bg-stone-200' for the cream/light theme
  // 'animate-pulse' keeps the loading effect
  <div className={`bg-stone-200 animate-pulse ${THEME_MIDNIGHT.radius} ${className}`} />
);

export default SkeletonBox;