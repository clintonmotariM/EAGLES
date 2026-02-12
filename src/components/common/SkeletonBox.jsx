import React from 'react';
import { THEME_MIDNIGHT } from '../../theme';

const SkeletonBox = ({ className = '' }) => (
  <div className={`bg-slate-800 animate-pulse ${THEME_MIDNIGHT.radius} ${className}`} />
);

export default SkeletonBox;