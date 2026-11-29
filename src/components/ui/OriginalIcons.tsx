import type { SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function KiraSealIcon({ size = 28, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <polygon
        points="11,2 21,2 30,11 30,21 21,30 11,30 2,21 2,11"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <polygon
        points="12.5,5.5 19.5,5.5 26.5,12.5 26.5,19.5 19.5,26.5 12.5,26.5 5.5,19.5 5.5,12.5"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.45"
      />
      <path
        d="M11 10V22M11 16L20 10M14.5 13.8L21 22"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function GeometricAppleIcon({ size = 28, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M16 8.5C16 6.2 17.6 4.2 20 3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M16 7.5C14.3 5.7 12.2 5 10.5 5.4C11.4 7.2 13.5 8.1 16 7.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <polygon
        points="16,9.5 22.5,10.5 26,16 23,24.5 16,28.5 9,24.5 6,16 9.5,10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M16 9.5V28.5M9.5 10.5L16 17.5L22.5 10.5"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.45"
      />
    </svg>
  );
}

export function ChessKingIcon({ size = 28, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M16 3V8.5M13.5 5.5H18.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <path
        d="M11 11.5L16 8.5L21 11.5L19.5 22.5H12.5L11 11.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M9 26.5H23L21.5 22.5H10.5L9 26.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <line
        x1="7.5"
        y1="29"
        x2="24.5"
        y2="29"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function ChessKnightIcon({ size = 28, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M10.5 24L12.5 16.5L8.5 14.5L10.5 9.5L15 5.5L17.5 3.5L18.5 6.5C21.8 8 23.5 11.5 23.5 16.5C23.5 19.5 22.2 21.8 21.5 24H10.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="13.5" cy="10.5" r="1" fill="currentColor" />
      <path
        d="M8.5 28H23.5L22 24H10L8.5 28Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ShinigamiEyeIcon({ size = 28, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M3 16C6.8 9.8 11.2 7 16 7C20.8 7 25.2 9.8 29 16C25.2 22.2 20.8 25 16 25C11.2 25 6.8 22.2 3 16Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="16" cy="16" r="1.8" fill="currentColor" />
      <path
        d="M16 4V6.5M16 25.5V28M7.5 7.5L9.5 9.5M22.5 22.5L24.5 24.5M24.5 7.5L22.5 9.5M9.5 22.5L7.5 24.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LCrestIcon({ size = 28, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect
        x="3.5"
        y="3.5"
        width="25"
        height="25"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.6"
      />
      <path
        d="M12.5 8.5V22.5H21.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M3.5 8.5H6.5M25.5 23.5H28.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.45"
      />
    </svg>
  );
}

export function DossierShieldIcon({ size = 28, className = "", ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M16 3.5L26 7.5V15.5C26 21.8 21.6 26.6 16 28.5C10.4 26.6 6 21.8 6 15.5V7.5L16 3.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M16 9V22M11.5 14H20.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.65"
        strokeLinecap="square"
      />
    </svg>
  );
}
