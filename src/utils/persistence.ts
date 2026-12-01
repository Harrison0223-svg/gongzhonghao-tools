const draftKey = 'gongzhonghao-tools:markdown-draft';

export function loadDraft(example: string): string {
  try {
    return localStorage.getItem(draftKey) ?? example;
  } catch {
    // Editing is still available when the browser blocks access to storage.
    return example;
  }
}

export function saveDraft(markdown: string): boolean {
  try {
    localStorage.setItem(draftKey, markdown);
    return true;
  } catch {
    return false;
  }
}
