/**
 * 导出 logo-main.svg → src/assets（页面引用）+ public/brand（favicon）
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LogoCubePaths } from '../src/components/brand/LogoCubePaths.tsx';
import { LOGO_CUBE_VIEWBOX } from '../src/components/brand/logoConstants.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const mainInner = renderToStaticMarkup(
  React.createElement(LogoCubePaths, {
    idPrefix: 'lm',
    variant: 'default',
    showSceneDecor: true,
  }),
);

const mainSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_CUBE_VIEWBOX}" fill="none" role="img" aria-hidden="true">
${mainInner}
</svg>
`;

mkdirSync(join(root, 'src/assets/logo'), { recursive: true });
mkdirSync(join(root, 'public/brand'), { recursive: true });

writeFileSync(join(root, 'src/assets/logo/logo-main.svg'), mainSvg, 'utf8');
writeFileSync(join(root, 'public/brand/logo-main.svg'), mainSvg, 'utf8');

console.log('Exported src/assets/logo/logo-main.svg & public/brand/logo-main.svg');
