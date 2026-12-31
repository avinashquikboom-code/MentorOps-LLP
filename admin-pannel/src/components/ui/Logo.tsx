import Image from "next/image";

interface LogoProps {
  variant?: "dark" | "light";
  priority?: boolean;
  className?: string;
}

export function Logo({
  variant = "dark",
  priority = false,
  className = "",
}: LogoProps) {
  const isLight = variant === "light";

  if (isLight) {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm select-none ${className}`}
      >
        <Image
          src="/images/mentorops-logo.png"
          alt="MentorOps LLP"
          width={195}
          height={65}
          priority={priority}
          className="h-9 sm:h-10 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <Image
        src="/images/mentorops-logo.png"
        alt="MentorOps LLP"
        width={195}
        height={65}
        priority={priority}
        className="h-9 sm:h-11 w-auto object-contain"
      />
    </span>
  );
}
