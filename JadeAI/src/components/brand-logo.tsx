import Image from 'next/image';

interface BrandLogoProps {
  size?: number;
  className?: string;
  priority?: boolean;
}

export function BrandLogo({ size = 40, className, priority }: BrandLogoProps) {
  return (
    <Image
      src="/jx-logo.webp"
      alt="JX"
      width={size}
      height={size}
      className={className}
      priority={priority}
    />
  );
}
