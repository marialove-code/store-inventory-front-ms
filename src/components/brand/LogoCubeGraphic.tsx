import React from 'react';
import { LogoCubePaths } from './LogoCubePaths';
import logoStyles from './logoAnimated.module.css';

type LogoCubeGraphicProps = {
  idPrefix: string;
  withPulse?: boolean;
  showSceneDecor?: boolean;
};

/** 共用立方体主视觉（大/小 Logo 同一套图形） */
export function LogoCubeGraphic({
  idPrefix,
  withPulse = true,
  showSceneDecor = true,
}: LogoCubeGraphicProps) {
  return (
    <LogoCubePaths
      idPrefix={idPrefix}
      showSceneDecor={showSceneDecor}
      glowClassName={withPulse ? logoStyles.glowPulse : undefined}
      sparkClassName={withPulse ? logoStyles.sparkPulse : undefined}
    />
  );
}
