import { useId } from 'react';
import { LogoCubeGraphic } from './LogoCubeGraphic';
import { LOGO_CUBE_VIEWBOX_MINIMAL } from './logoConstants';
import logoStyles from './logoAnimated.module.css';

type LogoMarkAnimatedProps = {
  className?: string;
};

/** 小尺寸动画 Logo（需父容器固定宽高） */
export default function LogoMarkAnimated({ className }: LogoMarkAnimatedProps) {
  const p = `mk-${useId().replace(/:/g, '')}`;

  return (
    <div className={[logoStyles.markFloat, logoStyles.markWrap, className].filter(Boolean).join(' ')}>
      <svg
        className={logoStyles.markSvg}
        viewBox={LOGO_CUBE_VIEWBOX_MINIMAL}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden
      >
        <LogoCubeGraphic idPrefix={p} variant="minimal" withPulse showSceneDecor={false} />
      </svg>
    </div>
  );
}
