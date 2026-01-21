import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon';
  theme?: 'brand' | 'white'; // brand = red/black, white = white/white
}

const Logo: React.FC<LogoProps> = ({ className = "h-10", variant = 'full', theme = 'brand' }) => {
  const pinColor = theme === 'brand' ? '#E23744' : '#FFFFFF';
  const sColor = theme === 'brand' ? '#FFFFFF' : '#E23744'; 
  const textColor = theme === 'brand' ? '#1C1C1C' : '#FFFFFF';

  return (
    <div className={`flex items-center gap-2 select-none ${className}`}>
      {/* Icon */}
      <svg
        viewBox="0 0 512 512"
        className="h-[1.5em] w-[1.5em] drop-shadow-sm"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Pin Shape */}
        <path
          d="M256 32C150 32 64 118 64 224c0 120 170 240 192 256s192-136 192-256C448 118 362 32 256 32z"
          fill={pinColor}
        />
        
        {/* 'S' Shape inside */}
        <path
          d="M320 160 
             C320 160 300 140 256 140 
             C210 140 170 160 170 200 
             C170 250 340 270 340 330 
             C340 380 290 400 246 400 
             C190 400 160 370 160 370"
          stroke={sColor}
          strokeWidth="45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      
      {/* Text */}
      {variant === 'full' && (
        <span 
          className="font-black tracking-tighter leading-none"
          style={{ color: textColor, fontSize: '1.25em' }}
        >
          SERVIZO
        </span>
      )}
    </div>
  );
};

export default Logo;