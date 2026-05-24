import logoMainUrl from '@/assets/logo/logo-main.svg?url';
import LogoMainAnimated from './LogoMainAnimated';
import LogoMarkAnimated from './LogoMarkAnimated';

export type BrandLogoVariant = 'main' | 'mark' | 'static';

type BrandLogoProps = {
  className?: string;
  alt?: string;
  /** main：登录主视觉；mark：顶栏角标；static：静态 SVG 图 */
  variant?: BrandLogoVariant;
};

/**
 * 全站 Logo 入口
 * - animated main / mark：等距玻璃立方体 SVG 动效
 * - static：导出图 logo-main.svg（favicon 等）
 */
export default function BrandLogo({
  className,
  alt = '',
  variant = 'static',
}: BrandLogoProps) {
  if (variant === 'main') {
    return <LogoMainAnimated className={className} />;
  }

  if (variant === 'mark') {
    return <LogoMarkAnimated className={className} />;
  }

  return (
    <img
      src={logoMainUrl}
      className={className}
      alt={alt}
      draggable={false}
      decoding="async"
    />
  );
}
