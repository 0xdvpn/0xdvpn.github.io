# Skill: dapp-connect-testnet

How to connect to a testnet dapp with Ghostbird, safely.

## Rules (always)

- **Testnet only** unless the user gives an explicit Go for that specific dapp.
- Before connecting to a **new** dapp, show the user: the URL, the origin, and what will be signed — then wait for their Go.
- Never sign a mainnet transaction, move real funds, deploy, or connect to a real-value dapp without an explicit per-action Go.
- Read every signature request in the terminal before approving it. `--approve` is always on.
- A faucet only needs a public address — never paste a seed or private key into a dapp.

## Tool

Ghostbird v0.6.1-vm — Chromium dapp browser (Playwright, persistent profile).

- Injects `window.ethereum` (EIP-1193 + EIP-6963) and `window.solana` (Phantom-style + wallet-standard), plus SUI, TRON, TON, NEAR providers.
- The wallet answers **only origins you allow**. The first time a new site calls the wallet, the terminal asks `Allow this origin? [y/N]`.
- `--approve` asks before every signature in the terminal.
- v0.6 security fix: Node reads the real frame URL — a page cannot spoof its origin.
- Run on a VM / sandbox Linux, not on Android (the browser part does not run on Termux).
- Use `--vm` (no GPU, small /dev/shm) and `--testnet-only` for all test work. VNC via SSH tunnel only, localhost-only.

## Safe launch (testnet only)

```bash
./launch-testnet.sh https://faucets.chain.link/sepolia
```

The script sets `GHOSTBIRD_VAULT` to the burner vault, sets `GHOSTBIRD_VM=1`, and runs:

```bash
browser.mjs --testnet-only --approve --vm <url>
```

It never sets a mainnet flag and never broadcasts without `--approve`. The vault password is prompted at runtime, never stored in a file here.

## First test dapps (testnet only)

- Chainlink Sepolia faucet — https://faucets.chain.link/sepolia — 0.5 Sepolia ETH + 25 test LINK. **Known block (2026-11-24): Cloudflare Turnstile failed 5 times in the browser; try in a real browser or use another Sepolia faucet.**
- Circle USDC faucet — https://faucet.circle.com — 20 USDC / 2h.
- Solana official faucet — https://faucet.solana.com — devnet SOL, paste address only.
- Sui faucet — https://faucet.sui.io — testnet SUI.
- TRON Nile faucet — https://nileex.io/join/getJoinPage — test TRX / USDT.

These need CAPTCHA / GitHub / wallet connect in the browser — they cannot be auto-claimed headlessly. Do them in the browser with the user watching the prompts.

## Verification done (2026-11-23)

- `npm install`: 178 packages, ok.
- `npm test`: 141/141 passed, 0 failures.
- Vault addresses in v0.6.1 code: EVM and Solana MATCH the burner addresses exactly; all 6 chains match.
- `browser.mjs` without a vault: correctly refuses to start ("no wallet").
- Playwright Chromium installed in the sandbox.
- Live dapp connection: not yet done — needs a specific dapp URL + user Go per dapp.

## Checklist before a live connection

1. URL shown to the user? ✓
2. Origin and what will be signed shown? ✓
3. User said Go for **this** dapp? ✓
4. `--testnet-only --approve --vm` flags on? ✓
5. Nothing on mainnet, no real value at risk? ✓
