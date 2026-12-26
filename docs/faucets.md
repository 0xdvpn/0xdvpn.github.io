# Step 4 - Faucet plan for devee's burner wallet
Date: 2026-11-23
Burner addresses (public only):
- EVM: 0xD3DAf8A4DE4bcf60a55262E14E5d210767D5d1F9
- Solana: AWiPHHDuqmFZ2TwRPh7q74cfHzyLkBRKKnFasUWN5Pw5
- SUI: 0x9dba8e0e5087e77bf12c9bd22774140d7e371a1829048b8b10871e6846f49d70
- TRON: TCsJHXMKBF5xUw2goo4QN6KmhRiTuDMex8
- TON: UQBk8zhra0ZWIiv6jAvPElN0KoXe4RdiMl2DRmxX5CdxJJkd (mainnet form, testnet form starts kQ/0Q - verify before claiming)
- NEAR: 3a92f42de05d936d97adfd87adc28d42ee96eab65f083bbb69fb5b9ee9072b95 (implicit hex account, NOT a named .testnet account)
- BTC testnet: tb1qmpcnwps6mdwdltlx03ewv2jf5ftmfedmvdutm6 (testnet4, BIP84)
- Circle mainnet: 0x211627831ef1076e51c0c8119f66a0a5cc966f95 (0 USDC)
- Circle testnet: 0xcb466747a93de09141155394f0925d4b3c8b66d5 (20 USDC ARC-TESTNET, already claimed)

## Mainnet - NO legitimate free faucets
There is no legitimate free mainnet faucet for ETH, SOL, SUI, TRX, TON, NEAR, or BTC. Any site offering free mainnet coins is a scam. Do not connect a wallet, do not paste a seed, do not pay a fee to "unlock" a faucet. Mainnet funds must be bought or transferred.

## Testnet - verified (official docs / multiple sources, checked 2026-11-23)
All amounts/limits change often. The faucet page itself is the final word. Never paste a seed or private key into a faucet. A faucet only needs a public address.

### EVM - Sepolia (chain 11155111)
- Chainlink Faucet - https://faucets.chain.link/sepolia - 0.5 Sepolia ETH + 25 test LINK per claim, wallet connect + GitHub login. Verified via chain.link guide.
- Alchemy Sepolia Faucet - https://www.alchemy.com/faucets/ethereum-sepolia - ~0.1 ETH, 24h, free Alchemy account.
- Google Cloud Web3 Faucet - https://cloud.google.com/application/web3/faucet/ethereum/sepolia - 0.05 ETH, Google account.
- QuickNode Sepolia Faucet - https://faucet.quicknode.com/ethereum/sepolia - ~0.05 ETH every 12h, requires 0.001 mainnet ETH on same address (burner has 0, so this one will likely fail for burner - use Chainlink/Alchemy first).

### EVM - Base Sepolia (84532), Arbitrum Sepolia, OP Sepolia, Polygon Amoy
- Coinbase Base Sepolia Faucet - https://coinbase.com/faucets/base-sepolia-faucet - Base Sepolia ETH.
- Alchemy Base Sepolia - https://www.alchemy.com/faucets/base-sepolia
- QuickNode Base Sepolia - https://faucet.quicknode.com/base/sepolia - once per 12h, mainnet balance check applies.
- Chainlink Faucet (multi-chain) - https://faucets.chain.link/ - Sepolia, Base Sepolia, Arbitrum Sepolia, etc.
- Circle USDC Faucet - https://faucet.circle.com/ - 20 USDC every 2h per network, no account, reCAPTCHA. Networks include Sepolia, Base Sepolia, Arbitrum Sepolia, OP Sepolia, Polygon Amoy, Avalanche Fuji, Solana Devnet, Arc Testnet. Already used for ARC-TESTNET via CLI.

### Solana Devnet
- Official Solana Faucet - https://faucet.solana.com - Solana Foundation, devnet + testnet, 2 requests per 8h anonymous, GitHub raises limit. Paste address only, no wallet connect needed for basic claim. Note: page tells AI agents to use programmatic alternatives.
- QuickNode Solana Devnet Faucet - https://faucet.quicknode.com/ - 1 drip per network every 12h.
- SolFaucet - https://solfaucet.com - community, public RPC airdrops. SolFaucet.io premium version exchanges mainnet SOL for devnet SOL at 1:10,000 - NOT free, avoid that version.

### SUI Testnet
- Official Sui Faucet - https://faucet.sui.io - Testnet/Devnet, connect wallet or paste address, Request SUI, proof-of-work now required. No mainnet faucet.
- Sui Discord #testnet-faucet - !faucet <address>
- CLI/SDK: requestSuiFromFaucetV3, sui client faucet works Devnet/Localnet only, not Testnet.

### TRON Nile Testnet (preferred over Shasta)
- Nile Faucet - https://nileex.io/join/getJoinPage - 1,000-2,000 TRX + 1,000 test USDT per day, reCAPTCHA, paste address.
- Shasta Faucet - https://shasta.tronex.io/join/getJoinPage - backup.
- TronFAQBot in official TRON Telegram/Discord - !nile <address>, !nile_usdt <address> - 5,000 TRX per 24h per docs.

### TON Testnet
- Testgiver TON Bot on Telegram - @testgiver_ton_bot - official per TON docs, 2 testnet GRAM per claim, 1 per hour, captcha. Address must be testnet form (kQ/0Q, not EQ/UQ). Our TON address is mainnet form UQ..., so convert to testnet form in Tonkeeper testnet mode first, or the bot will reject it. Flag: TON address unverified vs bip_utils, test with small amount first.
- Chainstack TON Faucet - https://faucet.chainstack.com/ton-testnet-faucet - 1 GRAM per 24h, only initialized wallets, free Chainstack account.

### NEAR Testnet
- Official NEAR Web Faucet - https://faucet.testnet.near.org - ~100 testnet NEAR, 1 per ~6h, requires a named .testnet account ID. Our burner NEAR is an implicit hex account (3a92...), NOT a named account, so this faucet may not accept it directly. Flag: need to create a named testnet account first, or use a different method.
- NEAR Explorer faucet - https://explorer.testnet.near.org - built-in faucet, same limitation likely.
- Thirdweb NEAR faucet - https://thirdweb.com - 0.01 NEAR per 24h, unverified, use only if official fails.
- Zalalena NEAR faucet - https://faucet.zalalena.com/near/ - third-party, no login, captcha, unverified, use with caution, never sign anything.

### Bitcoin Testnet4 (current, testnet3 deprecated)
- mempool.space Testnet4 Faucet - https://mempool.space/testnet4 - GitHub login required, per-account caps.
- coinfaucet.eu - https://coinfaucet.eu - testnet4, IP rate limiting, long-running.
- faucet.testnet4.dev - 0.005 BTC per claim, captcha.
- testnet.help - https://testnet.help/en/btcfaucet/testnet - up to 0.0001 BTC / 20,000 sats every 24h.
- Note: Testnet5 is a proposal, not merged, avoid. Our tb1 address is BIP84 testnet4 compatible.

## Schedule (proposed, needs your approval to automate)
- Daily balance check in Wallet Dashboard: ~07:37 WIB daily sync already on.
- Claim when low, at most once per faucet cooldown:
  - Circle USDC: every 2h, only when needed, 20 USDC per network.
  - Chainlink Sepolia: daily, 0.5 ETH.
  - Alchemy: every 24h.
  - Solana official: 2 per 8h.
  - Sui: as needed, PoW.
  - TRON Nile: daily.
  - TON Testgiver: hourly, max 2 GRAM per claim.
  - NEAR official: every ~6h, after named account is created.
  - BTC testnet4: daily.
- I will NOT auto-claim via browser without you, because most faucets need CAPTCHA, GitHub login, or wallet connect that I cannot pass alone. I will check balances, list which faucets are due, and claim the CLI/API ones I can (Circle, Sui V3, Solana CLI airdrop) on testnet only.
- Mainnet: never claim, never fund without your explicit amount/method approval.

## Unverified / avoid
- Any "free mainnet" faucet, any faucet asking for a seed/private key, any faucet asking for a payment to unlock, SolFaucet.io premium (mainnet SOL exchange), Zalalena / thirdweb (third-party, use only as backup, never sign).
- TON and NEAR: address format limitations above, verify in wallet app first.
