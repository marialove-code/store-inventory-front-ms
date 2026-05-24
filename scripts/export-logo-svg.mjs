/**
 * 导出 logo-main.svg（完整版）/ logo-icon.svg（精简版）
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LogoCubePaths } from '../src/components/brand/LogoCubePaths.tsx';
import {
  LOGO_CUBE_VIEWBOX,
  LOGO_CUBE_VIEWBOX_MINIMAL,
} from '../src/components/brand/logoConstants.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function cubeMarkup(idPrefix, variant) {
  return renderToStaticMarkup(
    React.createElement(LogoCubePaths, {
      idPrefix,
      variant,
      showSceneDecor: variant === 'default',
    }),
  );
}

const mainInner = cubeMarkup('lm', 'default');
const iconInner = cubeMarkup('li', 'minimal');

const mainSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_CUBE_VIEWBOX}" fill="none" role="img" aria-hidden="true">
${mainInner}
</svg>
`;

const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none" role="img" aria-hidden="true">
  <rect x="4" y="4" width="120" height="120" rx="26" fill="#FFFFFF"/>
  <rect x="4" y="4" width="120" height="120" rx="26" fill="none" stroke="#E8EEF8" stroke-width="1"/>
  <svg x="10" y="10" width="108" height="108" viewBox="${LOGO_CUBE_VIEWBOX_MINIMAL}" fill="none">
${iconInner}
  </svg>
</svg>
`;

mkdirSync(join(root, 'src/assets/logo'), { recursive: true });
mkdirSync(join(root, 'public/brand'), { recursive: true });

writeFileSync(join(root, 'src/assets/logo/logo-main.svg'), mainSvg, 'utf8');
writeFileSync(join(root, 'src/assets/logo/logo-icon.svg'), iconSvg, 'utf8');
/** favicon：index.html → /brand/logo-main.svg */
writeFileSync(join(root, 'public/brand/logo-main.svg'), mainSvg, 'utf8');

console.log('Exported src/assets/logo/* & public/brand/logo-main.svg');
