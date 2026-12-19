import type { SVGProps } from "react";

export function BrandLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M52 38H41C31 38 25 46 25 60C25 74 31 82 41 82H52"
        stroke="#f5f5f7"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M62 38V82H79C88 82 94 76 94 69C94 63 89 59 82 59C88 58 92 54 92 48C92 42 86 38 77 38H62Z"
        stroke="#f5f5f7"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="62"
        y1="59"
        x2="83"
        y2="59"
        stroke="#3b82f6"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      <circle cx="52" cy="82" r="4.8" fill="#3b82f6" />
    </svg>
  );
}
