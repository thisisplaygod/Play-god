interface LaceDividerProps {
  flipped?: boolean;
}

export default function LaceDivider({ flipped = false }: LaceDividerProps) {
  return (
    <div
      aria-hidden="true"
      style={{ transform: flipped ? 'scaleY(-1)' : undefined, lineHeight: 0 }}
    >
      <svg
        viewBox="0 0 1200 40"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="40"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id="lace" x="0" y="0" width="60" height="40" patternUnits="userSpaceOnUse">
            {/* Arch */}
            <path
              d="M0,40 Q10,10 20,20 Q30,30 40,20 Q50,10 60,40"
              fill="none"
              stroke="#c8ccd4"
              strokeWidth="0.8"
              opacity="0.55"
            />
            {/* Peak circle */}
            <circle cx="20" cy="20" r="1.2" fill="#c8ccd4" opacity="0.55" />
            <circle cx="40" cy="20" r="1.2" fill="#c8ccd4" opacity="0.55" />
            {/* Diamond between arches */}
            <path
              d="M30,32 L33,36 L30,40 L27,36 Z"
              fill="none"
              stroke="#c8ccd4"
              strokeWidth="0.6"
              opacity="0.4"
            />
            {/* Fine dots */}
            <circle cx="10" cy="30" r="0.6" fill="#c8ccd4" opacity="0.3" />
            <circle cx="50" cy="30" r="0.6" fill="#c8ccd4" opacity="0.3" />
            <circle cx="30" cy="14" r="0.6" fill="#c8ccd4" opacity="0.3" />
          </pattern>
        </defs>
        <rect width="1200" height="40" fill="url(#lace)" />
      </svg>
    </div>
  );
}
