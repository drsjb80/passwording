// Copies text to the clipboard and reports what happened.

export const COPIED = "Copied!";
export const COPY_FAILED = "Couldn't copy; select the password and copy it by hand.";

// clipboard is navigator.clipboard (passed in so tests can fake it).
// Returns the message to show; never throws.
export async function copyText(text, clipboard) {
  if (!text || !clipboard) {
    return COPY_FAILED;
  }
  try {
    await clipboard.writeText(text);
    return COPIED;
  } catch {
    // Browsers refuse when the page isn't focused or permission is denied.
    return COPY_FAILED;
  }
}
