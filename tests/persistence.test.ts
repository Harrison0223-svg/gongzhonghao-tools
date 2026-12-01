import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadDraft, saveDraft } from '../src/utils/persistence';

afterEach(() => vi.unstubAllGlobals());

describe('Markdown draft storage', () => {
  it('shows the example only when there is no saved draft', () => {
    const entries = new Map<string, string>([['other-editor', 'keep']]);
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => entries.get(key) ?? null,
      setItem: (key: string, value: string) => entries.set(key, value),
    });
    expect(loadDraft('example')).toBe('example');
    expect(entries.size).toBe(1);
    for (const draft of ['# 草稿\n🧪', '']) {
      expect(saveDraft(draft)).toBe(true);
      expect(loadDraft('example')).toBe(draft);
    }
    expect(entries.get('other-editor')).toBe('keep');
  });

  it('leaves editing available when storage is unavailable', () => {
    vi.stubGlobal('localStorage', undefined);
    expect(loadDraft('example')).toBe('example');
    expect(saveDraft('draft')).toBe(false);
  });
});
