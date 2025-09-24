import React from 'react';

const TricolorBg: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Subtle tricolor gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-white/10 to-green-500/5" />
      
      {/* Animated tricolor elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-white to-green-500 opacity-20" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 via-white to-orange-500 opacity-20" />
      
      {/* SIH watermark */}
      <div className="absolute bottom-4 right-4 text-xs opacity-20 font-semibold">
        SIH 2024
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-32 h-32 rounded-full bg-gradient-to-br from-orange-500/10 to-transparent animate-pulse" />
      <div className="absolute bottom-20 left-10 w-24 h-24 rounded-full bg-gradient-to-br from-green-500/10 to-transparent animate-pulse delay-1000" />
    </div>
  );
};

export default TricolorBg;