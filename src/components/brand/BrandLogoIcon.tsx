import logoIconUrl from '@/assets/logo/logo-icon.svg?url';

type BrandLogoIconProps = {
  className?: string;
};

/** 顶栏 / 后台 Header 用小图标（logo-icon.svg） */
export default function BrandLogoIcon({ className }: BrandLogoIconProps) {
  return (
    <img
      src={logoIconUrl}
      className={className}
      alt=""
      draggable={false}
      decoding="async"
    />
  );
}
