import type { SVGProps } from 'react'

export function BrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <rect width="48" height="48" rx="12" fill="#10B981" />
      <rect x="12" y="29" width="24" height="6" rx="2" fill="#FFFFFF" />
      <rect x="16" y="31" width="16" height="2" rx="1" fill="#059669" />
      <rect x="14" y="13" width="20" height="13" rx="3" fill="#FFFFFF" />
      <path
        d="M18 18H26"
        stroke="#059669"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M18 22H23"
        stroke="#059669"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="35" cy="12" r="3.5" fill="#022C22" />
    </svg>
  )
}
