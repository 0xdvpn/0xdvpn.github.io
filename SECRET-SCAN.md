# Secret scan — 0xdvpn.github.io — 2026-11-24

Checked before any publish. Do NOT publish until you say Go.

## File list (15 files, ~68K)
- LICENSE
- README.md
- SECRET-SCAN.md
- index.html
- style.css
- package.json
- scripts/check-links.mjs
- docs/dapp-connect.md
- docs/faucets.md
- docs/wallets.md
- skills/README.md
- skills/testnet-faucets.md
- skills/burner-wallet-verification.md
- skills/dapp-connect-testnet.md
- .gitignore (hidden, not shown by plain ls)

## Scan results (checked 2026-11-24)
- Vault / ZIP / .env / password / passphrase / mnemonic / private-key files: **0 found**
- `suiprivkey1` / `ed25519:` key material: **none found** (the pattern names appear only in this scan file's own rule text)
- 64-hex `0x...` matches: **all the same public SUI address** `0x9dba8e0e5087e77bf12c9bd22774140d7e371a1829048b8b10871e6846f49d70`
  - This is the burner SUI *public* address. It is not a private key.
  - No other 64-hex values in the repo.
- The words "private key" appear only in warnings ("never paste a private key"). No `BEGIN … PRIVATE KEY` block anywhere.

## Verdict
Clean for publish, public addresses only. No mnemonic, private key, vault password, backup passphrase, vault file, or backup ZIP in this folder.

Publish only after you say Go. Repo name for GitHub Pages: `0xdvpn.github.io`, site at https://0xdvpn.github.io
