export function replaceUrlParams(url: string, params: Record<string, string>): string {
  let result = url;
  
  Object.entries(params).forEach(([key, value]) => {
    const placeholder = `{${key}}`;
    result = result.replace(placeholder, value);
  });
  
  return result;
}

export function buildUrl(base: string, path: string): string {
  // Remove trailing slash from base and leading slash from path
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  
  return `${cleanBase}/${cleanPath}`;
}
