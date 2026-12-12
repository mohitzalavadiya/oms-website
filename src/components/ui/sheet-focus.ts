/**
 * Pure focus-trap navigation helper for modal dialogs.
 * Returns the element that should receive focus on Tab / Shift+Tab,
 * or null if default browser tab order should proceed within the dialog.
 */
export function getFocusTrapTarget<T>(
  focusables: readonly T[],
  activeElement: T | null,
  shiftKey: boolean,
  fallbackContainer: T | null,
): T | null {
  if (focusables.length === 0) {
    return fallbackContainer;
  }

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const isInside = activeElement !== null && focusables.includes(activeElement);

  if (shiftKey) {
    if (!isInside || activeElement === first) {
      return last;
    }
    return null;
  }

  if (!isInside || activeElement === last) {
    return first;
  }
  return null;
}
