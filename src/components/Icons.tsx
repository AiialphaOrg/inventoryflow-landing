import type { SVGProps } from 'react'

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number
  weight?: 'regular' | 'bold' | 'fill'
}

export function Storefront({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M48 139.59V216h160v-76.41" />
      <path d="M54 40h148l18 56H36l18-56z" />
      <path d="M96 96v16a32 32 0 0 1-64 0V96" />
      <path d="M160 96v16a32 32 0 0 1-64 0V96" />
      <path d="M224 96v16a32 32 0 0 1-64 0V96" />
    </svg>
  )
}

export function WifiSlash({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M48 40l160 176" />
      <path d="M107.72 65.17A159.1 159.1 0 0 1 232 93.19" />
      <path d="M24 93.19a159.22 159.22 0 0 1 45.7-21.56" />
      <path d="M150.25 111.79A111.55 111.55 0 0 1 199.78 129" />
      <path d="M56.22 129a111.35 111.35 0 0 1 42.19-18.88" />
      <path d="M92.92 161.48a63.84 63.84 0 0 1 56.14-8.17" />
      <circle cx="128" cy="204" r="12" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function WifiHigh({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M24 93.19a159.94 159.94 0 0 1 208 0" />
      <path d="M56.22 129a112 112 0 0 1 143.56 0" />
      <path d="M92.92 161.48a64 64 0 0 1 70.16 0" />
      <circle cx="128" cy="204" r="12" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Printer({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M64 80V40h128v40" />
      <rect x="64" y="152" width="128" height="64" />
      <path d="M64 176H32a8 8 0 0 1-8-8V96a16 16 0 0 1 16-16h176a16 16 0 0 1 16 16v72a8 8 0 0 1-8 8h-32" />
      <circle cx="188" cy="116" r="10" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function CheckCircle({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" {...props}>
      <circle cx="128" cy="128" r="96" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="16" />
      <path d="M88 136l24 24 56-56" stroke="currentColor" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Check({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M40 144l56 56L216 80" />
    </svg>
  )
}

export function X({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M200 56L56 200" />
      <path d="M200 200L56 56" />
    </svg>
  )
}

export function Books({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="40" y="40" width="48" height="176" rx="8" />
      <rect x="88" y="40" width="48" height="176" rx="8" />
      <path d="M136 48l46-12 36 168-46 12-36-168z" />
    </svg>
  )
}

export function Buildings({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 216h224" />
      <path d="M144 216V40a8 8 0 0 0-8-8H40a8 8 0 0 0-8 8v176" />
      <path d="M224 216V104a8 8 0 0 0-8-8h-72" />
      <path d="M64 72h32M64 112h32M64 152h32M176 136h16M176 176h16" />
    </svg>
  )
}

export function SlidersHorizontal({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M40 84h104M184 84h32M40 172h32M112 172h104" />
      <circle cx="164" cy="84" r="20" />
      <circle cx="92" cy="172" r="20" />
    </svg>
  )
}

export function Barcode({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M184 48h40v40M72 208H32v-40M224 168v40h-40M32 88V48h40" />
      <path d="M80 88v80M112 88v80M144 88v80M176 88v80" />
    </svg>
  )
}

export function CloudCheck({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M80 128a80 80 0 1 1 80 80H72a56 56 0 1 1 0-112" />
      <path d="M120 152l24 24 48-48" />
    </svg>
  )
}

export function DeviceMobile({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="64" y="24" width="128" height="208" rx="16" />
      <path d="M112 56h32" />
    </svg>
  )
}

export function HardDrives({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="40" y="48" width="176" height="64" rx="8" />
      <rect x="40" y="144" width="176" height="64" rx="8" />
      <circle cx="180" cy="80" r="10" fill="currentColor" stroke="none" />
      <circle cx="180" cy="176" r="10" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function ShieldCheck({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M40 56h176v56c0 88-88 112-88 112s-88-24-88-112V56z" />
      <path d="M96 136l24 24 48-48" />
    </svg>
  )
}

export function CaretDown({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M208 96l-80 80-80-80" />
    </svg>
  )
}

export function WarningCircle({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="128" cy="128" r="96" />
      <path d="M128 80v56" />
      <circle cx="128" cy="172" r="10" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function ArrowLeft({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M216 128H40" />
      <path d="M112 56L40 128l72 72" />
    </svg>
  )
}

export function Sun({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="128" cy="128" r="56" />
      <path d="M128 36V20M128 236v-16M63 63L51 51M205 205l-12-12M36 128H20M236 128h-16M63 193l-12 12M205 51l-12 12" />
    </svg>
  )
}

export function Moon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M210.67 150.33A88 88 0 0 1 105.67 45.33a88.06 88.06 0 1 0 105 105z" />
    </svg>
  )
}
