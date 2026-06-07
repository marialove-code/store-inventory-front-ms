import { useId } from 'react';
import { APP_TITLE } from '@/constants';
import { LogoCubeGraphic } from './LogoCubeGraphic';
import { LOGO_CUBE_VIEWBOX } from './logoConstants';
import logoStyles from './logoAnimated.module.css';

type LogoMainAnimatedProps = {
  className?: string;
};

/** 登录 / 注册主视觉 · 完整玻璃立方体系统 */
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
        aria-label={APP_TITLE}
      >
        <LogoCubeGraphic idPrefix={p} variant="default" withPulse showSceneDecor />
      </svg>
    </div>
  );
}
