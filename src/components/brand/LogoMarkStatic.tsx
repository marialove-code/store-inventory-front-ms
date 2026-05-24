import { useId } from 'react';
import { LogoCubeGraphic } from './LogoCubeGraphic';
import { LOGO_CUBE_VIEWBOX_MINIMAL } from './logoConstants';

type LogoMarkStaticProps = {
  className?: string;
};

/** 静态小 Logo */
export default function LogoMarkStatic({ className }: LogoMarkStaticProps) {
  const p = `ms-${useId().replace(/:/g, '')}`;

  return (
    <svg
      className={className}
      viewBox={LOGO_CUBE_VIEWBOX_MINIMAL}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-hidden
    >
      <LogoCubeGraphic idPrefix={p} variant="minimal" withPulse={false} showSceneDecor={false} />
    </svg>
  );
}
