import axios from 'axios';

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

/** 判断是否为 Excel（xlsx 为 ZIP，文件头 PK） */
async function isExcelBlob(blob: Blob): Promise<boolean> {
  if (blob.size < 4) return false;
  const buf = await blob.slice(0, 2).arrayBuffer();
  const view = new Uint8Array(buf);
  return view[0] === 0x50 && view[1] === 0x4b;
}

/** Blob 若为 JSON 错误体则解析错误信息 */
export async function tryParseBlobError(blob: Blob): Promise<string | null> {
  if (!blob || blob.size === 0) return '导出文件为空';

  if (await isExcelBlob(blob)) return null;

  try {
    const text = (await blob.text()).trim();
    if (!text.startsWith('{') && !text.startsWith('[')) return null;
    const json = JSON.parse(text) as { message?: string; msg?: string };
    return json.message || json.msg || '操作失败';
  } catch {
    return null;
  }
}

/** 解析导出请求异常（含 403/500 且 responseType=blob 的场景） */
export async function parseExportError(error: unknown, fallback = '导出失败'): Promise<string> {
  if (!axios.isAxiosError(error)) return fallback;

  const status = error.response?.status;
  const data = error.response?.data;

  if (data instanceof Blob) {
    const msg = await tryParseBlobError(data);
    if (msg) return msg;
  }

  if (data && typeof data === 'object' && 'message' in data) {
    const msg = (data as { message?: string }).message;
    if (msg) return msg;
  }

  if (status === 403) return '无权限执行导出';
  if (status === 401) return '登录已失效，请重新登录';

  return fallback;
}
