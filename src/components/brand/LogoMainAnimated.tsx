import React, { useId } from 'react';
import { LogoCubeGraphic } from './LogoCubeGraphic';
import { LOGO_CUBE_VIEWBOX } from './logoConstants';
import logoStyles from './logoAnimated.module.css';

type LogoMainAnimatedProps = {
  className?: string;
};

export default function LogoMainAnimated({ className }: LogoMainAnimatedProps) {
  const p = `lm-${useId().replace(/:/g, '')}`;

  return (
    <div className={[logoStyles.wrap, logoStyles.mainFloat, className].filter(Boolean).join(' ')}>
      <svg
        className={logoStyles.root}
        viewBox={LOGO_CUBE_VIEWBOX}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="智联数贸平台"
      >
        <LogoCubeGraphic idPrefix={p} showSceneDecor={false} />
      </svg>
    </div>
  );
}
