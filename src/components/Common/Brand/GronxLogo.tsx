import Link from "next/link";

interface GronxLogoProps {
  showSubtitle?: boolean;
}

export default function GronxLogo({ showSubtitle = true }: GronxLogoProps) {
  return (
    <Link href="/" className="inline-flex flex-col group focus:outline-none">
      <div className="flex items-center gap-1.5">
        <span className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-teal-800 flex items-center">
          GR
          <span className="relative inline-flex items-center justify-center mx-[1px]">
            <svg
              viewBox="0 0 28 28"
              className="w-6 h-6 text-teal-700"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="14"
                cy="14"
                r="10.5"
                stroke="currentColor"
                strokeWidth="4.5"
              />
              {/* Amber upward growth chevron inside the O */}
              <path
                d="M14 8.5L18.5 17.5L14 15L9.5 17.5L14 8.5Z"
                fill="#F59E0B"
              />
            </svg>
          </span>
          NX
        </span>
      </div>
      {showSubtitle && (
        <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.16em] text-teal-700/80 uppercase mt-0.5">
          Healthcare Business Development
        </span>
      )}
    </Link>
  );
}
