# Skill: testnet-faucets

How to claim testnet tokens for the burner wallet, safely and in order.

## Rules (always)

- Testnet only. No legitimate free mainnet faucet exists — any site offering free mainnet coins is a scam.
- A faucet only ever needs a **public address**. Never paste a seed or private key into a faucet, a website, or chat.
- Never pay a fee to "unlock" a faucet.
- Verify every source first. Flag fake / unverified ones.
- Claim only when the balance is low, and only once per faucet cooldown.

## Burner addresses (public only)

- EVM: `0xD3DAf8A4DE4bcf60a55262E14E5d210767D5d1F9`
- Solana: `AWiPHHDuqmFZ2TwRPh7q74cfHzyLkBRKKnFasUWN5Pw5`
- SUI: `0x9dba8e0e5087e77bf12c9bd22774140d7e371a1829048b8b10871e6846f49d70`
- TRON: `TCsJHXMKBF5xUw2goo4QN6KmhRiTuDMex8`
- BTC testnet: `tb1qmpcnwps6mdwdltlx03ewv2jf5ftmfedmvdutm6`
- Circle testnet: `0xcb466747a93de09141155394f0925d4b3c8b66d5`

## Faucets that work via CLI / API (claimable without a browser)

| Faucet | Chain | Amount / cooldown | How |
|---|---|---|---|
| Sui official faucet V3 (PoW) | SUI testnet | 1 SUI per claim | `requestSuiFromFaucetV3` via the Sui SDK. Claimed 2026-11-24: 1 SUI, digest `CEt9LDbNnTH4sgKYFWMd2wUT3Fccr8Q6dTYgVxgThLhz`. |
| Circle USDC faucet | Arc Testnet / Sepolia / Base Sepolia, … | 20 USDC / 2h per network | Circle CLI `circle faucet`, or web. Already claimed 20 USDC on Arc Testnet. |

## Faucets that need a browser (manual)

| Faucet | Chain | Amount / cooldown | Needs |
|---|---|---|---|
| Chainlink | Sepolia | 0.5 ETH + 25 LINK | Wallet connect + Turnstile. **Blocked 2026-11-24: Turnstile failed 5 times, no claim.** Also needs ≥1 LINK on mainnet for the ETH drip. Try in a real browser, or use Alchemy / Google Cloud instead. |
| Alchemy | Sepolia / Base Sepolia | ~0.1 ETH / 24h | Free Alchemy account + login. |
| Google Cloud Web3 | Sepolia | 0.05 ETH | Google account login. |
| Solana official | Solana devnet | 2 SOL / 8h | Paste address only at faucet.solana.com. RPC `requestAirdrop` is **closed** (code 410). |
| TRON Nile | TRON Nile | 1,000–2,000 TRX + 1,000 USDT / day | Web + reCAPTCHA. |
| TON Testgiver bot | TON testnet | 2 GRAM / claim, 1/h | Telegram bot + captcha. Address must be testnet form (`kQ…` / `0Q…`), not the mainnet `UQ…` form. TON address is unverified — test small first. |
| NEAR official | NEAR testnet | ~100 NEAR / ~6h | A **named `.testnet` account**. The burner NEAR is an implicit hex account and does not exist on testnet — create a named account first. |
| BTC testnet4 | BTC testnet4 | 0.005 BTC / up to 0.0001 BTC / 24h | GitHub login / captcha, depending on the faucet (mempool.space, coinfaucet.eu, faucet.testnet4.dev). |

## New finds (verified 2026-11-24, manual)

- **Chainstack faucet** — multi-chain (Sepolia, Solana devnet, TON, Base, …), API for auto top-ups every 24h. Needs a free Chainstack account.
- **Robinhood Chain testnet faucet** — 0.01 testnet ETH + 5 Stock Tokens per claim, 24h, paste address only.

## Unverified — do not use as a primary source

faucetlink.to (thin aggregator), tools.gizmolab.io (needs wallet connect), faucet.zalalena.com (third-party, captcha, never sign), thirdweb chainlist and Blockchair awesome faucets (directories, not faucets).

## Checklist for a claim run

1. Check the balance first (public chain API).
2. Check the cooldown — has enough time passed since the last claim?
3. Claim via CLI/API if possible; otherwise list it as manual with link, amount, and what it needs.
4. Re-check the balance and record the receipt (digest / tx hash) or the error.
5. Update `docs/faucets.md` with the result.
