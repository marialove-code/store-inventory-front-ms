/** 从 Content-Disposition 解析文件名 */
export function parseFilenameFromDisposition(disposition?: string, fallback = 'download.xlsx') {
  if (!disposition) return fallback;
  const utf8Match = /filename\*=UTF-8''([^;\s]+)/i.exec(disposition);
  if (utf8Match?.[1]) return decodeURIComponent(utf8Match[1]);
  const asciiMatch = /filename="?([^";\n]+)"?/i.exec(disposition);
  return asciiMatch?.[1]?.trim() || fallback;
}

/** 触发浏览器下载 Blob */
export function saveBlobAsFile(blob: Blob, filename: string) {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.URL.revokeObjectURL(url);
}

/** Blob 若为 JSON 错误体则解析错误信息 */
export async function tryParseBlobError(blob: Blob): Promise<string | null> {
  const isJson =
    blob.type.includes('application/json') || blob.type.includes('text/json') || blob.size < 2048;
  if (!isJson) return null;
  try {
    const text = await blob.text();
    const json = JSON.parse(text);
    return json.message || json.msg || '操作失败';
  } catch {
    return null;
  }
}
