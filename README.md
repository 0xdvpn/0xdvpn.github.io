# 0xdvpn — DYOR, testnet first

Hi, I'm devee — 0xdvpn. Crypto enthusiast, developer, creator. Active in airdrops, testnets, bug fixes and bounty programs.

Motto: **DYOR on everything.**

I do social tasks for airdrops, testnets and bounties only if the project also supports on-chain participation (wallet only). Points-only campaigns are usually a waste of time.

This repo is my public workbench. Everything here is public-only: addresses, docs, scripts, and guides. No seeds, no private keys, no passwords, no vaults, no backups.

## What is here

- **Wallet Dashboard** — multi-chain burner wallet + Circle Agent Wallets, mainnet/testnet switch, live balances, swap quotes. Built with Muse.
- **Dapp connection layer** — Ghostbird v0.6.1-vm, Chromium dapp browser, EVM + Solana from one seed, testnet-only by default, approve every signature.
- **Faucet guide** — verified official testnet faucets only. No legitimate free mainnet faucets exist.
- **Docs** — public addresses, derivation paths, and how I verify them.

## Public wallets (test / burner — do not send mainnet funds you cannot afford to lose)

Burner EVM: `0xD3DAf8A4DE4bcf60a55262E14E5d210767D5d1F9`
Burner Solana: `AWiPHHDuqmFZ2TwRPh7q74cfHzyLkBRKKnFasUWN5Pw5`
Burner SUI: `0x9dba8e0e5087e77bf12c9bd22774140d7e371a1829048b8b10871e6846f49d70`
Burner TRON: `TCsJHXMKBF5xUw2goo4QN6KmhRiTuDMex8`
Burner TON: `UQBk8zhra0ZWIiv6jAvPElN0KoXe4RdiMl2DRmxX5CdxJJkd` — unverified, test with a small amount first
Burner NEAR: `3a92f42de05d936d97adfd87adc28d42ee96eab65f083bbb69fb5b9ee9072b95`
Burner BTC: `bc1qg7rkm6wg0s9zpzjqz8kpgcej2dw8m2qlygh0vm`
Burner BTC testnet: `tb1qmpcnwps6mdwdltlx03ewv2jf5ftmfedmvdutm6`

Circle Agent Wallet, mainnet: `0x211627831ef1076e51c0c8119f66a0a5cc966f95`
Circle Agent Wallet, testnet: `0xcb466747a93de09141155394f0925d4b3c8b66d5` — 20 USDC on Arc Testnet, faucet-tested

Full list with derivation paths: `docs/wallets.md`

## Verification

- Ghostbird v0.6.1 tests: 141/141 passed
- EVM, TRON, SUI, BTC matched an independent cross-check (bip_utils). Solana matched via SLIP-10. TON flagged unverified.
- Two clean backup re-imports matched all addresses.
- No secret is ever stored in this repo. See `SECRET-SCAN.md`.

## Rules I work by

1. Testnet first. Mainnet only after approval, with a small amount.
2. Never paste a seed or private key into a website, a faucet, or chat.
3. Verify every source first. Flag fake / unverified ones.
4. No wash-trading, no fake volume.
5. If a project is points-only with no on-chain participation, I'm skeptical.

## Website

Static site at the repo root — `index.html` + `style.css`, publish it with GitHub Pages from the `0xdvpn.github.io` repo. No build step, no tracking, no secrets.

Find me: GitHub https://github.com/0xdvpn — X https://x.com/devepeen (@devepeen)

## GitHub

- Profile README — https://github.com/0xdvpn (repo `0xdvpn`, created on publish — its README shows on the profile page)
- Skills — https://github.com/0xdvpn/0xdvpn.github.io/tree/main/skills (testnet faucets, burner-wallet verification, testnet dapp connection)
- Repos plan and project board — local pack `0xdvpn-github` (`repos.md`, `PROJECT.md`); published after Go

---

Built with devee.muse. Not financial advice. DYOR.
