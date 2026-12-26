# Skill: burner-wallet-verification

How to verify a multi-chain burner wallet's addresses before trusting them.

## Rules (always)

- Never paste a seed or private key into a website, a faucet, or chat. Verification uses **public addresses and derivation paths only**.
- Verify every address against an independent source before using it. One tool's output is not proof.
- Label anything unverified. If a chain doesn't match, say so plainly and test with a small amount first.

## What to verify

For each chain, check three things:

1. **The address the wallet tool derives** (e.g. Ghostbird `vault.mjs` / `wallet.mjs`).
2. **The same address from an independent library** (e.g. `bip_utils` in Python) using the same mnemonic and derivation path.
3. **A clean re-import** — import the vault/backup in a fresh, empty directory and confirm every address matches the original.

## Derivation paths (burner wallet)

| Chain | Path | Address |
|---|---|---|
| EVM | `m/44'/60'/0'/0/0` | `0xD3DAf8A4DE4bcf60a55262E14E5d210767D5d1F9` |
| Solana | `m/44'/501'/0'/0'` | `AWiPHHDuqmFZ2TwRPh7q74cfHzyLkBRKKnFasUWN5Pw5` |
| SUI | `m/44'/784'/0'/0'/0'` | `0x9dba8e0e5087e77bf12c9bd22774140d7e371a1829048b8b10871e6846f49d70` |
| TRON | `m/44'/195'/0'/0/0` | `TCsJHXMKBF5xUw2goo4QN6KmhRiTuDMex8` |
| TON | `m/44'/607'/0'` | `UQBk8zhra0ZWIiv6jAvPElN0KoXe4RdiMl2DRmxX5CdxJJkd` |
| NEAR | `m/44'/397'/0'` | `3a92f42de05d936d97adfd87adc28d42ee96eab65f083bbb69fb5b9ee9072b95` |
| BTC SegWit | `m/84'/0'/0'/0/0` | `bc1qg7rkm6wg0s9zpzjqz8kpgcej2dw8m2qlygh0vm` |
| BTC testnet | `m/84'/1'/0'/0/0` | `tb1qmpcnwps6mdwdltlx03ewv2jf5ftmfedmvdutm6` |

## Known results (2026-11-23, cross-checked)

- **MATCH:** EVM, TRON, SUI, BTC (BTC matched only after fixing a bech32 witness-version bug — verified against the `abandon` test vector `bc1qcr8te4kr609gcawutmrza0j4xv80jy8z306fyu`).
- **MATCH via SLIP-10:** Solana (its Bip44 path differs in bip_utils — that is expected, not a failure).
- **MISMATCH / UNVERIFIED:** TON — bip_utils derives a different address because of a different contract version. Label it unverified and test with a small amount first.
- **Ghostbird tests:** 141/141 passed (v0.6.1-vm).
- **Clean re-imports:** two passed — all addresses matched the originals.

## Common traps

- **Bech32 witness version:** a SegWit address built with the wrong witness version looks valid but is a different address. Always check against a known test vector.
- **Address formats:** TON has mainnet (`UQ…` / `EQ…`) and testnet (`kQ…` / `0Q…`) forms of the same address hash. A faucet that wants testnet form will reject the mainnet form.
- **NEAR implicit accounts:** a hex implicit account (like `3a92…`) is not a named `.testnet` account. Faucets that require a named account will not accept it.
- **Backup vs import format:** a Ghostbird vault backup (`ghostbird.vault.json`) is **not** a Bitget-importable backup. Bitget imports a mnemonic, a private key, or a keystore — so an import file must contain the 24 words (encrypted, never in plain text in chat).

## Checklist before publishing an address

1. Derived by the wallet tool? ✓
2. Matched by an independent library? ✓ (or flagged unverified)
3. Survived a clean re-import? ✓
4. No seed, key, or password anywhere in the published files? ✓ (run the secret scan)
