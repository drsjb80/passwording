# Passwording

My current password and MFA recommendations, published with GitHub Pages.

- `index.html`: start here, with the decision tree
- `mfa.html`: multi-factor authentication
- `passwords.html`: random-character password generator
- `passphrases.html`: XKCD-style passphrase generator

Everything runs in the browser with plain HTML and JavaScript. Random
numbers come from `crypto.getRandomValues()`, never `Math.random()`, and
nothing is sent to a server.

## Development

Needs Node 20 or later; there are no dependencies to install. GitHub Actions
runs the tests and lint on every push and pull request (`.github/workflows/ci.yml`).

```bash
npm test          # node:test unit tests
npm run lint      # ESLint (fetched by npx)
python3 -m http.server 8000   # then open http://localhost:8000
```

The word list in `js/words.js` comes from
[first20hours/google-10000-english](https://github.com/first20hours/google-10000-english)
(20k list): unique lowercase words of 5 to 8 letters, minus offensive words.

## License

MIT; see `LICENSE`.
