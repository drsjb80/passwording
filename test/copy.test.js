import { test } from "node:test";
import assert from "node:assert/strict";
import { copyText, COPIED, COPY_FAILED } from "../js/copy.js";

function fakeClipboard() {
  return {
    text: null,
    async writeText(text) {
      this.text = text;
    },
  };
}

test("copies the text and says so", async () => {
  const clipboard = fakeClipboard();
  assert.equal(await copyText("s3cret!", clipboard), COPIED);
  assert.equal(clipboard.text, "s3cret!");
});

test("reports failure when the browser refuses", async () => {
  const refusing = {
    async writeText() {
      throw new Error("NotAllowedError");
    },
  };
  assert.equal(await copyText("s3cret!", refusing), COPY_FAILED);
});

test("reports failure with no clipboard or nothing to copy", async () => {
  assert.equal(await copyText("s3cret!", undefined), COPY_FAILED);
  const clipboard = fakeClipboard();
  assert.equal(await copyText("", clipboard), COPY_FAILED);
  assert.equal(clipboard.text, null);
});
