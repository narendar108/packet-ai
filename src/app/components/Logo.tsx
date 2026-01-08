type LogoProps = {
  className?: string;
  size?: number;
};

export default function Logo({ className = "", size = 32 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background with gradient */}
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id="packetGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
      </defs>

      {/* Rounded square background */}
      <rect
        x="0"
        y="0"
        width="40"
        height="40"
        rx="10"
        fill="url(#logoGradient)"
      />

      {/* Packet/data stream icon - stylized "P" made of data blocks */}
      <g fill="white">
        {/* Top row - 3 small squares representing data packets */}
        <rect x="10" y="8" width="5" height="5" rx="1" opacity="0.9" />
        <rect x="17" y="8" width="5" height="5" rx="1" opacity="0.7" />
        <rect x="24" y="8" width="5" height="5" rx="1" opacity="0.5" />

        {/* Middle section - larger block */}
        <rect x="10" y="15" width="12" height="10" rx="2" />

        {/* Flowing data indicator */}
        <rect x="24" y="15" width="5" height="5" rx="1" opacity="0.6" />
        <rect x="24" y="22" width="5" height="5" rx="1" opacity="0.4" />

        {/* Bottom row */}
        <rect x="10" y="27" width="5" height="5" rx="1" opacity="0.9" />
        <rect x="17" y="27" width="5" height="5" rx="1" opacity="0.7" />
        <rect x="24" y="27" width="5" height="5" rx="1" opacity="0.5" />
      </g>
    </svg>
  );
}
