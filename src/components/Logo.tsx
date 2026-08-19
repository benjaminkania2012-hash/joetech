import React from "react";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export default function Logo({ className = "h-8", iconOnly = false }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Official Joe Tech geometric J logo */}
      <svg
        viewBox="0 0 100 100"
        className="h-full w-auto aspect-square"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top Orange Parallelogram */}
        <polygon
          points="41,20 59,20 55,40 37,40"
          fill="#FE734A"
        />

        {/* Left Foot of the J */}
        <polygon
          points="29,60 46,60 50,80 33,80"
          fill="#FFFFFF"
        />

        {/* Main Right Stem of the J */}
        <polygon
          points="55,40 73,40 66,80 50,80"
          fill="#FFFFFF"
        />
      </svg>

      {!iconOnly && (
        <span className="font-extrabold text-2xl tracking-wider text-white font-sans flex items-center">
          JOE<span className="text-[#FE734A] ml-1">TECH</span>
        </span>
      )}
    </div>
  );
}
