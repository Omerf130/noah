/** Detect `<dialog>.showModal()` without importing the ConfirmDialog client module. */
export function supportsNativeDialog(): boolean {
  if (typeof HTMLDialogElement === 'undefined') {
    return false
  }

  return typeof HTMLDialogElement.prototype.showModal === 'function'
}