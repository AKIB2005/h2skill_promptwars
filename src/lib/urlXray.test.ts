import { describe, expect, it } from 'vitest';
import { inspectUrl } from './urlXray';

describe('local URL inspection', () => {
  it('identifies the actual host without exposing embedded credentials', () => {
    const result = inspectUrl('Visit https://bank.example@evil.example/path');
    expect(result?.hostname).toBe('evil.example');
    expect(result?.flags.join(' ')).toContain('credentials');
    expect(JSON.stringify(result)).not.toContain('bank.example');
  });
  it('identifies encoded internationalized names and insecure IP URLs', () => {
    expect(inspectUrl('https://bücher.example')?.flags.join(' ')).toContain('punycode');
    expect(inspectUrl('http://127.0.0.1')?.flags).toHaveLength(2);
    expect(inspectUrl('ordinary text')).toBeNull();
  });
});
