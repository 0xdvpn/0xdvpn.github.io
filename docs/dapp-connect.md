# Step 5 - Dapp connection layer (Ghostbird v0.6.1-vm)
Date: 2026-11-23
Base: ~/workspace/work/ghostbird-v0.6.1-vm/ (version 0.6.1, 141 tests passed)
Wallet: burner vault at ~/workspace/work/burner-wallet/ghostbird.vault.json
  - EVM: 0xD3DAf8A4DE4bcf60a55262E14E5d210767D5d1F9 (m/44'/60'/0'/0/0) - VERIFIED MATCH
  - Solana: AWiPHHDuqmFZ2TwRPh7q74cfHzyLkBRKKnFasUWN5Pw5 (m/44'/501'/0'/0') - VERIFIED MATCH
  - Also: SUI, TRON, TON, NEAR (same seed, see addresses.json)
No mnemonic, private key, vault password, or backup passphrase in this folder.
Vault password is prompted at runtime, never stored here.

## What this is
- browser.mjs = Chromium dapp browser (Playwright, persistent profile ghostbird-profile/)
  - Injects window.ethereum (EIP-1193 + EIP-6963) and window.solana (Phantom-style + wallet-standard)
  - Also SUI, TRON, TON, NEAR providers (see provider.js)
  - Wallet answers ONLY origins you allow. First time a new site calls the wallet, the terminal asks Allow this origin? [y/N]
  - --approve asks before every signature in the terminal.
  - v0.6 security fix: Node reads the real frame URL, a page cannot spoof its origin.
- run.mjs = single-dapp runner, one URL only, same providers.

## Everyday VM use (recommended)
- Run on a VM / sandbox Linux, not on Android (browser part does not run on Termux).
- Use --vm (no GPU, small /dev/shm), --testnet-only for all test work, --approve always.
- VNC via SSH tunnel only, localhost-only, per vm/README-VM.md in the Ghostbird folder.
- Everyday wallet = small balance. Mainnet signs real transactions: keep --approve on and read each request.

## Safe launch (testnet only)
See launch-testnet.sh in this folder. It:
- sets GHOSTBIRD_VAULT to the burner vault
- sets GHOSTBIRD_VM=1
- runs browser.mjs --testnet-only --approve --vm
- takes a dapp URL as $1
- never sets a mainnet flag, never broadcasts without --approve
Usage (on the VM, in tmux):
  ./launch-testnet.sh https://faucets.chain.link/sepolia
Before connecting to a NEW dapp, I will show you: the URL, the origin, and what will be signed, and wait for your Go. No mainnet dapp, no real-value dapp, without your explicit approval for that dapp.

## First test dapps (testnet only, from Step 4)
- Chainlink Sepolia faucet: https://faucets.chain.link/sepolia - 0.5 Sepolia ETH, wallet connect + GitHub
- Circle USDC faucet: https://faucet.circle.com/ - 20 USDC / 2h
- Solana official faucet: https://faucet.solana.com - devnet SOL, paste address only
- Sui faucet: https://faucet.sui.io - testnet SUI
- TRON Nile faucet: https://nileex.io/join/getJoinPage - test TRX/USDT
These need CAPTCHA / GitHub / wallet connect in the browser - I cannot auto-claim them headlessly. I will do them in the browser with you watching the prompts.

## Verification done 2026-11-23
- npm install: 178 packages, ok
- npm test: 12 + 14 + 27 + 24 + 29 + 24 + 11 = 141 tests passed, 0 failures
- vault.mjs addresses (v0.6.1 code, burner vault): EVM and Solana MATCH addresses.json exactly, all 6 chains match
- browser.mjs without a vault: correctly refuses to start ("no wallet")
- Playwright Chromium installed in sandbox (chromium-1255, headless shell)
- Live dapp connection: NOT yet done - needs a specific dapp URL + your Go per dapp (see above)
