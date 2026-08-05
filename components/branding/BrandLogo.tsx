import Image from 'next/image'

type BrandLogoProps = {
  size?: number
  className?: string
  imageClassName?: string
  priority?: boolean
}

export default function BrandLogo({
  size = 36,
  className = '',
  imageClassName = '',
  priority = false,
}: BrandLogoProps) {
  return (
    <span
      className={`relative inline-flex flex-shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Image
        src="/branding/thafhan-mark.png"
        alt=""
        width={400}
        height={355}
        priority={priority}
        className={`h-full w-full object-contain ${imageClassName}`}
      />
    </span>
  )
}
