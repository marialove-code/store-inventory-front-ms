/**
 * 上传静态资源 URL 处理。
 *
 * 部署约定（与 Nginx 一致）：
 * - 后端入库路径：/upload/{avatar|goods|brand}/...
 * - 生产：Nginx 用 alias 直接托管 /upload/ 目录（不经 Spring，无需 JWT）
 * - 开发：Vite 将 /upload 代理到后端 /api/upload
 *
 * 展示层保持 /upload/... 即可，不要补 /api 前缀。
 */

/** 将后端存储路径转为浏览器可访问的 URL（仅用于 img/Image 展示） */
export function resolveUploadUrl(path?: string | null): string | undefined {
  const src = path?.trim();
  if (!src) return undefined;
  if (/^https?:\/\//i.test(src) || src.startsWith('data:') || src.startsWith('blob:')) {
    return src;
  }
  // 兼容误带 /api 前缀的存量数据 → 还原为 Nginx 静态路径
  if (src.startsWith('/api/upload/')) {
    return src.slice(4);
  }
  if (src.startsWith('upload/')) {
    return `/${src}`;
  }
  return src;
}

/** 保存接口时使用：统一为后端存储格式 /upload/... */
export function normalizeUploadPathForApi(path: string): string {
  const resolved = resolveUploadUrl(path);
  if (!resolved) return path.trim();
  return resolved;
}

/** 批量解析上传路径（商品多图等） */
export function resolveUploadUrls(paths: string[]): string[] {
  return paths.map((p) => resolveUploadUrl(p) ?? p);
}
