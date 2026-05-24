import React, { useId } from 'react';
import { LogoCubeGraphic } from './LogoCubeGraphic';
import { LOGO_CUBE_VIEWBOX } from './logoConstants';

type LogoMarkStaticProps = {
  className?: string;
};

/** 顶栏 / 侧栏等静态小 Logo（与 logo-main、logo-icon 同一套立方体图形） */
export default function LogoMarkStatic({ className }: LogoMarkStaticProps) {
  const p = `ms-${useId().replace(/:/g, '')}`;

  return (
    <svg
      className={className}
      viewBox={LOGO_CUBE_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-hidden
    >
      <LogoCubeGraphic idPrefix={p} withPulse={false} showSceneDecor={false} />
    </svg>
  );
}
