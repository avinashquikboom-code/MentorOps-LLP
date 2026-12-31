interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function Logo({ variant = "dark", className = "" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="10"
          fill={isLight ? "rgba(0, 213, 229, 0.14)" : "#002B45"}
          stroke={isLight ? "#00D5E5" : "none"}
          strokeWidth={isLight ? "1.2" : "0"}
        />
        <path
          d="M9 28V13.5L16.5 21.5L20 17.5L23.5 21.5L31 13.5V28"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 11L23.2 14.2L20 17.4L16.8 14.2L20 11Z"
          fill="#00D5E5"
        />
        <circle cx="9" cy="28" r="1.8" fill="#00D5E5" />
        <circle cx="31" cy="28" r="1.8" fill="#00D5E5" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[19px] font-extrabold tracking-tight ${
            isLight ? "text-white" : "text-[#002B45]"
          }`}
        >
          Mentor<span className="text-[#00D5E5]">Ops</span>
        </span>
        <span
          className={`text-[10px] font-semibold tracking-[0.22em] uppercase mt-0.5 ${
            isLight ? "text-slate-300" : "text-slate-500"
          }`}
        >
          LLP · HVAC Engineering
        </span>
      </span>
    </span>
  );
}
