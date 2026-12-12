const configuredBase = String(import.meta.env.VITE_DATA_BASE_URL || '').trim().replace(/\/+$/, '');

export function dataUrl(path) {
  const normalizedPath = `/${String(path || '').replace(/^\/+/, '')}`;
  return `${configuredBase}${normalizedPath}`;
}

export function dataApiBaseUrl() {
  return dataUrl('/api/v1');
}
