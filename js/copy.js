// Copy button shared by the password and passphrase generators.

export const COPIED = "Copied!";
export const COPY_FAILED = "Couldn't copy; select it and copy it by hand.";

// How long the status message stays up.
const STATUS_MILLISECONDS = 3000;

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

// Copies output's text when button is clicked and shows the result in status.
// The caller enables the button only when output holds something worth copying.
export function attachCopyButton(button, output, status, clipboard) {
  let statusTimer = null;
  button.addEventListener("click", async () => {
    status.textContent = await copyText(output.textContent, clipboard);
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      status.textContent = "";
    }, STATUS_MILLISECONDS);
  });
}
