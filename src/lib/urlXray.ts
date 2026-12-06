/** Structural inspection only: never fetch or navigate to the supplied address. */
export function inspectUrl(input: string) {
  const match = input.match(/https?:\/\/[^\s<>"']+/i);
  if (!match) return null;
  try {
    const url = new URL(match[0]);
    const hostname = url.hostname;
    const flags: string[] = [];
    if (url.protocol === 'http:') flags.push('Unencrypted HTTP connection');
    if (url.username || url.password) flags.push('Embedded credentials can disguise the real host');
    if (hostname.includes('xn--')) flags.push('Internationalized hostname encoded as punycode');
    if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(hostname) || hostname.startsWith('[')) flags.push('Numeric IP address instead of a hostname');
    if (!/^(?:\d{1,3}\.){3}\d{1,3}$/.test(hostname) && hostname.split('.').length > 3) flags.push('Multiple hostname labels: check the actual host carefully');
    if (url.port) flags.push('Non-default port');
    return { protocol: url.protocol.slice(0, -1).toUpperCase(), hostname, flags };
  } catch { return null; }
}

