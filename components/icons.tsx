
import React from 'react';

// Generic Icon Prop Type
type IconProps = {
  className?: string;
};

export const BrainCircuitIcon: React.FC<IconProps> = ({ className = "h-8 w-8 text-indigo-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 5a3 3 0 1 0-5.993.142"/><path d="M18 12a3 3 0 1 0-4 2.828"/><path d="M12 19a3 3 0 1 0-5.993-.142"/><path d="M12 5a3 3 0 1 0 5.993.142"/><path d="M6 12a3 3 0 1 0 4 2.828"/><path d="M12 19a3 3 0 1 0 5.993-.142"/><path d="M12 5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M12 19a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/><path d="M6 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"/><path d="M18 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z"/><path d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M4.5 9.5v-3"/><path d="M4.5 17.5v-3"/><path d="M9.5 4.5h-3"/><path d="M17.5 4.5h-3"/><path d="M9.5 20.5h-3"/><path d="M17.5 20.5h-3"/><path d="M19.5 9.5v-3"/><path d="M19.5 17.5v-3"/><path d="m14.5 9.5-3-3"/><path d="m9.5 14.5 3 3"/><path d="m14.5 14.5-3 3"/><path d="m9.5 9.5 3-3"/>
  </svg>
);

export const SparklesIcon: React.FC<IconProps> = ({ className = "h-5 w-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
  </svg>
);

export const BugIcon: React.FC<IconProps> = ({ className = "h-5 w-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M20.97 5c0 2.1-1.6 3.8-3.53 4"/><path d="M7 13h10"/>
  </svg>
);

export const PerformanceIcon: React.FC<IconProps> = ({ className = "h-5 w-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m12 14 4-4"/><path d="M12 14 8 10"/><path d="m12 14-4 4"/><path d="m12 6 4 4"/><path d="m12 6-4 4"/>
  </svg>
);

export const StyleIcon: React.FC<IconProps> = ({ className = "h-5 w-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" /><path d="M12 2v20"/><path d="m17 7-10 10"/>
  </svg>
);

export const SuggestionIcon: React.FC<IconProps> = ({ className = "h-5 w-5" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M8 21h8"/><path d="M12 17v4"/><path d="M12 3v2.34"/><path d="m15.4 5.4-.5 1.73"/><path d="m8.6 5.4.5 1.73"/><path d="M3 12h2.34"/><path d="M18.66 12H21"/><path d="M7 16.5 3.5 19"/><path d="m17 16.5 3.5 2.5"/><path d="M12 3a6.8 6.8 0 0 0-4.9 2 7 7 0 0 0-2.1 5c0 2.4 1.2 4.5 3 5.7"/><path d="M12 3a6.8 6.8 0 0 1 4.9 2 7 7 0 0 1 2.1 5c0 2.4-1.2 4.5-3 5.7"/>
  </svg>
);

export const AlertTriangleIcon: React.FC<IconProps> = ({ className = "h-8 w-8" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>
    </svg>
);
