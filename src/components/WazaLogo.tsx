interface WazaLogoProps {
  className?: string;
  showText?: boolean;
}

export function WazaLogo({ className = '', showText = true }: WazaLogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10"
      >
        {/* Main chat bubble */}
        <path
          d="M8 6C8 4.89543 8.89543 4 10 4H30C31.1046 4 32 4.89543 32 6V24C32 25.1046 31.1046 26 30 26H12L6 32V8C6 6.89543 6.89543 6 8 6Z"
          className="fill-whatsapp-green"
        />
        {/* AI spark/sparkle */}
        <path
          d="M28 2L28.9 5.1L32 6L28.9 6.9L28 10L27.1 6.9L24 6L27.1 5.1L28 2Z"
          className="fill-yellow-400"
        />
        {/* Second sparkle */}
        <path
          d="M34 8L34.6 10.1L37 11L34.6 11.9L34 14L33.4 11.9L31 11L33.4 10.1L34 8Z"
          className="fill-yellow-400"
        />
        {/* Brain/circuit pattern inside bubble */}
        <circle cx="14" cy="14" r="2" className="fill-white" />
        <circle cx="20" cy="14" r="2" className="fill-white" />
        <circle cx="26" cy="14" r="2" className="fill-white" />
        <path
          d="M16 14H18M22 14H24M14 16V20H18V16M22 16V20H26V16"
          className="stroke-white stroke-1.5 stroke-linecap-round"
        />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-xl font-bold text-gray-900 dark:text-white">Waza</span>
          <span className="text-xs font-medium text-whatsapp-green">AI</span>
        </div>
      )}
    </div>
  );
}

export function WazaLogoIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M8 6C8 4.89543 8.89543 4 10 4H30C31.1046 4 32 4.89543 32 6V24C32 25.1046 31.1046 26 30 26H12L6 32V8C6 6.89543 6.89543 6 8 6Z"
        className="fill-whatsapp-green"
      />
      <path
        d="M28 2L28.9 5.1L32 6L28.9 6.9L28 10L27.1 6.9L24 6L27.1 5.1L28 2Z"
        className="fill-yellow-400"
      />
      <circle cx="14" cy="14" r="2" className="fill-white" />
      <circle cx="20" cy="14" r="2" className="fill-white" />
      <circle cx="26" cy="14" r="2" className="fill-white" />
    </svg>
  );
}
