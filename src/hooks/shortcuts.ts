export function shortcutAction(e: KeyboardEvent): 'generate' | 'undo' | 'redo' | null {
  const el = e.target instanceof Element ? e.target : null;
  if (el?.closest('input,textarea,select,[contenteditable]')) return null;
  const k = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && !e.altKey) return k === 'y' || (k === 'z' && e.shiftKey) ? 'redo' : k === 'z' ? 'undo' : null;
  // Spasi pada tombol/link tetap menjalankan aksi bawaannya.
  return e.code === 'Space' && !el?.closest('button,a') ? 'generate' : null;
}
