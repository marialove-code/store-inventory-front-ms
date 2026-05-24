/**
 * 从 LogoCubeGraphic 导出 logo-main.svg / logo-icon.svg，保证与登录页图形一致
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LogoCubePaths } from '../src/components/brand/LogoCubePaths.tsx';
import { LOGO_CUBE_VIEWBOX } from '../src/components/brand/logoConstants.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function cubeMarkup(idPrefix, showSceneDecor) {
  return renderToStaticMarkup(
    React.createElement(LogoCubePaths, {
      idPrefix,
      showSceneDecor,
    }),
  );
}

const mainInner = cubeMarkup('lm', true);
const iconInner = cubeMarkup('li', false);

const mainSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_CUBE_VIEWBOX}" fill="none" role="img" aria-hidden="true">
${mainInner}
</svg>
`;

const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none" role="img" aria-hidden="true">
  <rect x="4" y="4" width="120" height="120" rx="26" fill="#FFFFFF"/>
  <rect x="4" y="4" width="120" height="120" rx="26" fill="none" stroke="#E8EEF8" stroke-width="1"/>
  <svg x="8" y="8" width="112" height="112" viewBox="${LOGO_CUBE_VIEWBOX}" fill="none">
${iconInner}
  </svg>
</svg>
`;

const iconOnlySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_CUBE_VIEWBOX}" fill="none" role="img" aria-hidden="true">
${iconInner}
</svg>
`;

mkdirSync(join(root, 'public/brand'), { recursive: true });

writeFileSync(join(root, 'src/assets/logo/logo-main.svg'), mainSvg, 'utf8');
writeFileSync(join(root, 'src/assets/logo/logo-icon.svg'), iconSvg, 'utf8');
writeFileSync(join(root, 'public/logo-icon.svg'), iconSvg, 'utf8');
writeFileSync(join(root, 'public/brand/logo-icon.svg'), iconSvg, 'utf8');
writeFileSync(join(root, 'public/brand/logo-main.svg'), mainSvg, 'utf8');

console.log('Exported logo-main.svg & logo-icon.svg');
