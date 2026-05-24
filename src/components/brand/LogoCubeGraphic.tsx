import { LogoCubePaths, type LogoCubePathsProps } from './LogoCubePaths';
import logoStyles from './logoAnimated.module.css';

type LogoCubeGraphicProps = {
  idPrefix: string;
  variant?: LogoCubePathsProps['variant'];
  withPulse?: boolean;
  showSceneDecor?: boolean;
};

export function LogoCubeGraphic({
  idPrefix,
  variant = 'default',
  withPulse = true,
  showSceneDecor = false,
}: LogoCubeGraphicProps) {
  const anim = withPulse ? logoStyles : undefined;

  return (
    <LogoCubePaths
      idPrefix={idPrefix}
      variant={variant}
      showSceneDecor={showSceneDecor}
      glowClassName={anim?.glowPulse}
      sparkClassName={anim?.sparkPulse}
      outerFrameClassName={anim?.outerFrameDrift}
      floatBlockAClassName={anim?.floatBlockA}
      floatBlockBClassName={anim?.floatBlockB}
      floatBlockCClassName={anim?.floatBlockC}
      floatBlockDClassName={anim?.floatBlockD}
      particleClassName={anim?.particleDrift}
      platformClassName={anim?.platformPulse}
      glassCapClassName={anim?.glassCapFloat}
      lightFlowClassName={withPulse ? anim?.lightFlow : undefined}
      holoScanClassName={withPulse ? anim?.holoScan : undefined}
    />
  );
}
