"use client";

import React from "react";

interface WeatherIconSubProps {
  size: number;
}

// 3D Sun Icon (Clear)
export function Sun3D({ size }: WeatherIconSubProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="overflow-visible"
    >
      <defs>
        <radialGradient id="sun3dGrad" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFDD0" />
          <stop offset="15%" stopColor="#FFEA6C" />
          <stop offset="60%" stopColor="#FF9800" />
          <stop offset="100%" stopColor="#E65100" />
        </radialGradient>
        <linearGradient id="ray3dGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="100%" stopColor="#F57C00" />
        </linearGradient>
        <filter id="shadow3d" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow
            dx="2"
            dy="5"
            stdDeviation="4"
            floodColor="#E65100"
            floodOpacity="0.35"
          />
        </filter>
      </defs>

      {/* Sun Rays - rotate independently */}
      <g
        transform="translate(50, 50)"
        filter="url(#shadow3d)"
        style={{
          animation: "spin 45s linear infinite",
          transformOrigin: "center",
        }}
      >
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <rect
            key={i}
            x="-5"
            y="-44"
            width="10"
            height="20"
            rx="5"
            fill="url(#ray3dGrad)"
            transform={`rotate(${angle})`}
          />
        ))}
      </g>

      {/* Sun Body */}
      <circle
        cx="50"
        cy="50"
        r="28"
        fill="url(#sun3dGrad)"
        filter="url(#shadow3d)"
      />
      {/* 3D Highlight Curve */}
      <path
        d="M 30 38 A 24 24 0 0 1 70 38 A 28 28 0 0 0 30 38 Z"
        fill="#FFFFFF"
        opacity="0.45"
      />
    </svg>
  );
}

// 3D Sun Behind Cloud (Partly Cloudy / Clouds)
export function Clouds3D({ size }: WeatherIconSubProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="overflow-visible"
    >
      <defs>
        <radialGradient id="sunBack3dGrad" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFDD0" />
          <stop offset="30%" stopColor="#FFD54F" />
          <stop offset="100%" stopColor="#FF6F00" />
        </radialGradient>
        <linearGradient id="rayBack3dGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="100%" stopColor="#FF8F00" />
        </linearGradient>

        <linearGradient id="frontCloud3dGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#EBF4FC" />
          <stop offset="100%" stopColor="#BFD6EB" />
        </linearGradient>
        <linearGradient id="backCloud3dGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D9E7F4" />
          <stop offset="100%" stopColor="#9CB7D1" />
        </linearGradient>

        <filter id="cloudShadow3d" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="1"
            dy="4"
            stdDeviation="4"
            floodColor="#0F172A"
            floodOpacity="0.12"
          />
        </filter>
        <filter id="sunBackGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="2"
            stdDeviation="3"
            floodColor="#FF8F00"
            floodOpacity="0.25"
          />
        </filter>
      </defs>
      <g transform="translate(38, 38)" filter="url(#sunBackGlow)">
        <g
        // style={{
        //   animation: "spin 50s linear infinite",
        //   transformOrigin: "center",
        // }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <rect
              key={i}
              x="-3"
              y="-26"
              width="6"
              height="11"
              rx="3"
              fill="url(#rayBack3dGrad)"
              transform={`rotate(${angle})`}
            />
          ))}
        </g>
        <circle cx="0" cy="0" r="17" fill="url(#sunBack3dGrad)" />
        <path
          d="M -12 -8 A 15 15 0 0 1 12 -8 A 17 17 0 0 0 -12 -8 Z"
          fill="#FFFFFF"
          opacity="0.4"
        />
      </g>

      <path
        d="M28 60a12 12 0 0 1 23-4 16 16 0 0 1 28 3 12 12 0 0 1-4 21H28a12 12 0 0 1 0-24z"
        fill="url(#backCloud3dGrad)"
        opacity="0.8"
        transform="translate(4, -8) scale(0.9)"
      />

      {/* Front Cloud */}
      <path
        d="M22 66a14 14 0 0 1 27-5 18 18 0 0 1 32 4 14 14 0 0 1-5 24H22a14 14 0 0 1 0-27z"
        fill="url(#frontCloud3dGrad)"
        filter="url(#cloudShadow3d)"
      />

      {/* Front Cloud Highlight */}
      <path
        d="M 35 52 A 16 16 0 0 1 66 56 A 18 18 0 0 0 35 50 Z"
        fill="#FFFFFF"
        opacity="0.45"
      />
    </svg>
  );
}

// 3D Stormy Cloud + 3D Raindrops
export function Rain3D({ size }: WeatherIconSubProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="overflow-visible group cursor-pointer"
    >
      <style>{`
        /* Cloud Float & Hover Rotation Animations */
        @keyframes weather-cloud-float {
          0%, 100% {
            transform: translate(15px, 11px) scale(0.85) translateY(0px);
          }
          50% {
            transform: translate(15px, 11px) scale(0.85) translateY(-3px);
          }
        }
        @keyframes weather-cloud-float-hover {
          0%, 100% {
            transform: translate(15px, 11px) scale(0.9) translateY(0px) rotate(1deg);
          }
          50% {
            transform: translate(15px, 11px) scale(0.9) translateY(-5px) rotate(-1deg);
          }
        }
        
        .weather-cloud {
          animation: weather-cloud-float 6s ease-in-out infinite;
          transform-origin: 58px 63px;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        svg:hover .weather-cloud {
          animation: weather-cloud-float-hover 3s ease-in-out infinite;
        }

        /* Rain Drop Drip Animations */
        @keyframes weather-drop-drip {
          0% {
            transform: translate(18px, 12px) scale(0.9);
            opacity: 0.9;
          }
          20% {
            transform: translate(18px, 15px) scaleY(1.15) scaleX(0.85);
            opacity: 1;
          }
          35% {
            transform: translate(18px, 68px) scaleY(1.3) scaleX(0.7);
            opacity: 0.9;
          }
          36% {
            transform: translate(18px, 68px) scale(0);
            opacity: 0;
          }
          70% {
            transform: translate(18px, 12px) scale(0);
            opacity: 0;
          }
          85% {
            transform: translate(18px, 12px) scale(0.95);
            opacity: 0.95;
          }
          100% {
            transform: translate(18px, 12px) scale(0.9);
            opacity: 0.9;
          }
        }

        .weather-big-drop {
          animation: weather-drop-drip 4s infinite ease-in-out;
          transform-origin: 33px 32px;
        }
        
        svg:hover .weather-big-drop {
          animation: weather-drop-drip 1.8s infinite cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* Splash Animations */
        @keyframes weather-splash-effect {
          0%, 33% {
            transform: scale(0);
            opacity: 0;
          }
          35% {
            transform: scale(0.4);
            opacity: 0.9;
          }
          60% {
            transform: scale(1.2);
            opacity: 0;
          }
          100% {
            transform: scale(1.2);
            opacity: 0;
          }
        }

        .weather-splash {
          animation: weather-splash-effect 4s infinite ease-in-out;
          transform-origin: 33px 80px;
        }

        svg:hover .weather-splash {
          animation: weather-splash-effect 1.8s infinite cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* Background Showers Animations */
        @keyframes weather-rain-shower {
          0% {
            transform: translateY(0px) scaleY(0.8);
            opacity: 0;
          }
          20% {
            opacity: 0.5;
          }
          80% {
            transform: translateY(20px) scaleY(1.1);
            opacity: 0;
          }
          100% {
            transform: translateY(20px) scaleY(1.1);
            opacity: 0;
          }
        }

        .weather-shower-drop-1 {
          animation: weather-rain-shower 2.5s infinite linear;
        }
        .weather-shower-drop-2 {
          animation: weather-rain-shower 2.5s infinite linear;
          animation-delay: 1.25s;
        }

        svg:hover .weather-shower-drop-1 {
          animation: weather-rain-shower 1.2s infinite linear;
        }
        svg:hover .weather-shower-drop-2 {
          animation: weather-rain-shower 1.2s infinite linear;
          animation-delay: 0.6s;
        }
      `}</style>
      <defs>
        {/* Rich 3D Cloud Gradient */}
        <linearGradient id="rainCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E2EBF4" />
          <stop offset="35%" stopColor="#A8B9CC" />
          <stop offset="100%" stopColor="#697D93" />
        </linearGradient>

        {/* 3D Drop Gradient */}
        <linearGradient id="dropGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#90CAF9" />
          <stop offset="50%" stopColor="#1E88E5" />
          <stop offset="100%" stopColor="#1565C0" />
        </linearGradient>

        {/* Highlight Gradient for Glassy Edge */}
        <linearGradient id="dropHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
        </linearGradient>

        {/* Cloud Drop Shadow */}
        <filter id="cloudShadow3d" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="2"
            dy="6"
            stdDeviation="5"
            floodColor="#0F172A"
            floodOpacity="0.2"
          />
        </filter>

        {/* Raindrop Shadow */}
        <filter id="dropShadow3d" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow
            dx="1"
            dy="3"
            stdDeviation="3"
            floodColor="#0D47A1"
            floodOpacity="0.25"
          />
        </filter>
      </defs>

      {/* Background Shower Drop 1 */}
      <g transform="translate(52, 70)">
        <path
          className="weather-shower-drop-1"
          d="M0 0 C0 0 2 3 2 4.5 A2 2 0 0 1 -2 4.5 C-2 3 0 0 0 0 Z"
          fill="url(#dropGrad)"
          opacity="0.6"
        />
      </g>

      {/* Background Shower Drop 2 */}
      <g transform="translate(68, 72)">
        <path
          className="weather-shower-drop-2"
          d="M0 0 C0 0 2 3 2 4.5 A2 2 0 0 1 -2 4.5 C-2 3 0 0 0 0 Z"
          fill="url(#dropGrad)"
          opacity="0.6"
        />
      </g>

      {/* Splash Ripple */}
      <ellipse
        cx="33"
        cy="80"
        rx="6"
        ry="2.5"
        className="weather-splash"
        fill="none"
        stroke="url(#dropGrad)"
        strokeWidth="1"
      />

      {/* Rain Drop (Top Left) */}
      <g className="weather-big-drop">
        {/* Main Teardrop Body */}
        <path
          d="M15 2 C15 2 24 14 24 20 A9 9 0 0 1 6 20 C6 14 15 2 15 2 Z"
          fill="url(#dropGrad)"
          filter="url(#dropShadow3d)"
        />
        {/* 3D Highlight curve on the raindrop */}
        <path
          d="M12 6 C12 6 9 12 9 18 A6 6 0 0 0 12.5 22"
          stroke="url(#dropHighlight)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
        {/* Glassy reflection dot */}
        <circle cx="12" cy="10" r="1.5" fill="#FFFFFF" opacity="0.8" />
      </g>

      {/* Cloud Body (Bottom Right) */}
      <g className="weather-cloud">
        {/* Shadow layer below the cloud for depth */}
        <path
          d="M22 56a14 14 0 0 1 27-5 18 18 0 0 1 32 4 14 14 0 0 1-5 24H22a14 14 0 0 1 0-27z"
          fill="#4F6072"
          opacity="0.2"
          transform="translate(1, 3)"
        />
        {/* Main Cloud Path */}
        <path
          d="M22 56a14 14 0 0 1 27-5 18 18 0 0 1 32 4 14 14 0 0 1-5 24H22a14 14 0 0 1 0-27z"
          fill="url(#rainCloudGrad)"
          filter="url(#cloudShadow3d)"
        />
        {/* 3D Light Rim Highlight on top edge */}
        <path
          d="M 35 42 A 16 16 0 0 1 66 46 A 18 18 0 0 0 35 40 Z"
          fill="#FFFFFF"
          opacity="0.4"
        />
      </g>
    </svg>
  );
}

// 3D Cloud + Drizzle
export function Drizzle3D({ size }: WeatherIconSubProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="overflow-visible"
    >
      <defs>
        <linearGradient id="drizzleCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#B6C8D7" />
        </linearGradient>
        <linearGradient
          id="drizzleDropGrad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#B3E5FC" />
          <stop offset="100%" stopColor="#4FC3F7" />
        </linearGradient>
        <filter id="cloudShadow3d" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="1"
            dy="4"
            stdDeviation="4"
            floodColor="#0F172A"
            floodOpacity="0.12"
          />
        </filter>
      </defs>

      {/* Drizzle Drops */}
      <g>
        {[
          { x: 35, y: 72, delay: "0s" },
          { x: 48, y: 74, delay: "0.5s" },
          { x: 61, y: 71, delay: "0.25s" },
        ].map((drop, idx) => (
          <path
            key={idx}
            className="animate-rain-fall"
            d="M0 4.5 A3 3 0 0 0 6 4.5 C6 2.6 3 0 3 0 C3 0 0 2.6 0 4.5 Z"
            fill="url(#drizzleDropGrad)"
            transform={`translate(${drop.x}, ${drop.y})`}
            style={{ animationDelay: drop.delay }}
          />
        ))}
      </g>

      {/* Cloud Body */}
      <path
        d="M22 56a14 14 0 0 1 27-5 18 18 0 0 1 32 4 14 14 0 0 1-5 24H22a14 14 0 0 1 0-27z"
        fill="url(#drizzleCloudGrad)"
        filter="url(#cloudShadow3d)"
      />

      {/* Cloud Highlight */}
      <path
        d="M 35 42 A 16 16 0 0 1 66 46 A 18 18 0 0 0 35 40 Z"
        fill="#FFFFFF"
        opacity="0.4"
      />
    </svg>
  );
}

// 3D Stormy Cloud + Glowing Bolt (Thunderstorm)
export function Thunderstorm3D({ size }: WeatherIconSubProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="overflow-visible"
    >
      <defs>
        <linearGradient id="stormCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7E8E9E" />
          <stop offset="100%" stopColor="#3F4D5A" />
        </linearGradient>
        <linearGradient id="boltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF176" />
          <stop offset="100%" stopColor="#F57F17" />
        </linearGradient>
        <filter id="boltGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="4"
            floodColor="#FFEB3B"
            floodOpacity="0.85"
          />
        </filter>
        <filter id="cloudShadow3d" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="1"
            dy="4"
            stdDeviation="4"
            floodColor="#0F172A"
            floodOpacity="0.2"
          />
        </filter>
      </defs>

      {/* Lightning Bolt */}
      <path
        className="animate-lightning-flash"
        d="M52 48 L40 64 H49 L42 84 L62 60 H51 L56 48 Z"
        fill="url(#boltGrad)"
        filter="url(#boltGlow)"
      />

      {/* Cloud Body */}
      <path
        d="M22 56a14 14 0 0 1 27-5 18 18 0 0 1 32 4 14 14 0 0 1-5 24H22a14 14 0 0 1 0-27z"
        fill="url(#stormCloudGrad)"
        filter="url(#cloudShadow3d)"
      />

      {/* Cloud Highlight */}
      <path
        d="M 35 42 A 16 16 0 0 1 66 46 A 18 18 0 0 0 35 40 Z"
        fill="#FFFFFF"
        opacity="0.2"
      />
    </svg>
  );
}

// 3D Soft Cloud + Snowflakes (Snow)
export function Snow3D({ size }: WeatherIconSubProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="overflow-visible"
    >
      <defs>
        <linearGradient id="snowCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#C4D7E6" />
        </linearGradient>
        <filter id="cloudShadow3d" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="1"
            dy="4"
            stdDeviation="4"
            floodColor="#0F172A"
            floodOpacity="0.12"
          />
        </filter>
      </defs>

      {/* Snowflakes */}
      <g>
        {[
          { x: 34, y: 73, delay: "0s" },
          { x: 50, y: 76, delay: "0.7s" },
          { x: 64, y: 72, delay: "0.3s" },
        ].map((flake, idx) => (
          <g
            key={idx}
            className="animate-snow-fall"
            transform={`translate(${flake.x}, ${flake.y})`}
            style={{ animationDelay: flake.delay }}
          >
            <path
              d="M-3 0 H3 M0 -3 V3 M-2 -2 L2 2 M-2 2 L2 -2"
              stroke="#81D4FA"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>

      {/* Cloud Body */}
      <path
        d="M22 56a14 14 0 0 1 27-5 18 18 0 0 1 32 4 14 14 0 0 1-5 24H22a14 14 0 0 1 0-27z"
        fill="url(#snowCloudGrad)"
        filter="url(#cloudShadow3d)"
      />

      {/* Cloud Highlight */}
      <path
        d="M 35 42 A 16 16 0 0 1 66 46 A 18 18 0 0 0 35 40 Z"
        fill="#FFFFFF"
        opacity="0.45"
      />
    </svg>
  );
}

// 3D Fog Lines (Mist / Fog / Haze)
export function Fog3D({ size }: WeatherIconSubProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="overflow-visible"
    >
      <defs>
        <linearGradient id="fogGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ECEFF1" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#CFD8DC" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ECEFF1" stopOpacity="0.3" />
        </linearGradient>
        <filter id="fogShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow
            dx="1"
            dy="2"
            stdDeviation="3"
            floodColor="#90A4AE"
            floodOpacity="0.25"
          />
        </filter>
      </defs>

      <g filter="url(#fogShadow)">
        {[
          { y: 35, width: 50, x: 25, speed: "3.5s" },
          { y: 48, width: 62, x: 19, speed: "5s" },
          { y: 61, width: 44, x: 28, speed: "4s" },
        ].map((line, idx) => (
          <rect
            key={idx}
            className="animate-fog-drift"
            x={line.x}
            y={line.y}
            width={line.width}
            height="8"
            rx="4"
            fill="url(#fogGrad)"
            style={{ animationDuration: line.speed }}
          />
        ))}
      </g>
    </svg>
  );
}

interface WeatherIconProps {
  main: string;
  size?: number;
}

export default function WeatherIcon({ main, size = 64 }: WeatherIconProps) {
  switch (main?.toLowerCase()) {
    case "clear":
      return <Sun3D size={size} />;
    case "clouds":
      return <Clouds3D size={size} />;
    case "rain":
      return <Rain3D size={size} />;
    case "drizzle":
      return <Drizzle3D size={size} />;
    case "thunderstorm":
      return <Thunderstorm3D size={size} />;
    case "snow":
      return <Snow3D size={size} />;
    case "mist":
    case "smoke":
    case "haze":
    case "dust":
    case "fog":
    case "sand":
    case "ash":
    case "squall":
    case "tornado":
      return <Fog3D size={size} />;
    default:
      return <Sun3D size={size} />;
  }
}
