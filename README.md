## 🎆 Happy New Year 2027
Thank you to everyone who used Crypto Tools Lab in 2026. Every calculator stays free, private and instant — no sign-up, no tracking of your inputs. Here's to a clear and disciplined 2027.

→ [Open the tools](https://bs-crypto-tools.netlify.app/)

---

# Crypto Tools Lab

Open-source, client-side crypto calculators for trade math, risk sizing, DCA averaging, live network fees, and token dilution.

Live demo: [https://bs-crypto-tools.netlify.app/](https://bs-crypto-tools.netlify.app/)

## Calculators

| Tool | Live path | Computes |
| --- | --- | --- |
| PnL & Fee | [`/pnl-calculator/`](https://bs-crypto-tools.netlify.app/pnl-calculator/) | Spot and futures gross/net PnL, maker/taker fees, fee-adjusted breakeven, margin ROI, estimated liquidation price, and a shareable PNG trade card |
| Position Size & Risk | [`/position-size-calculator/`](https://bs-crypto-tools.netlify.app/position-size-calculator/) | Position size in coins and USD from account balance, risk percent, entry, stop-loss, optional take-profit, required margin, and risk/reward |
| DCA | [`/dca-calculator/`](https://bs-crypto-tools.netlify.app/dca-calculator/) | Weighted average entry, total invested capital, coin holdings, breakeven, and unrealized PnL across multiple buys |
| Gas Fee | [`/gas-fee-calculator/`](https://bs-crypto-tools.netlify.app/gas-fee-calculator/) | BTC sat/vB and ETH Gwei converted to USD for sends, ERC-20 transfers, and DEX swaps, plus live Fear & Greed |
| FDV & Token Dilution | [`/fdv-dilution-calculator/`](https://bs-crypto-tools.netlify.app/fdv-dilution-calculator/) | Market cap, FDV, FDV/MCap ratio, locked-supply overhang, and flat-MCap diluted prices for full or custom unlocks |
| Liquidation & Funding | [`/liquidation-funding-calculator/`](https://bs-crypto-tools.netlify.app/liquidation-funding-calculator/) | Simplified isolated/cross perpetual liquidation price, funding cost and break-even |
| Wallet & Tx Explorer | [`/wallet-tx-explorer/`](https://bs-crypto-tools.netlify.app/wallet-tx-explorer/) | Detect EVM/BTC/Solana/Tron address or hash format and open a free public explorer |
| 2027 Macro Calendar | [`/macro-calendar-2027/`](https://bs-crypto-tools.netlify.app/macro-calendar-2027/) | Verified 2027 FOMC, CPI, employment and PCE dates in local time |
| Token Red-Flag Checklist | [`/token-red-flag-checklist/`](https://bs-crypto-tools.netlify.app/token-red-flag-checklist/) | 18 due-diligence questions scored Low/Medium/High |
| Impermanent Loss | [`/impermanent-loss-calculator/`](https://bs-crypto-tools.netlify.app/impermanent-loss-calculator/) | 50/50 LP vs holding and break-even fees |
| Staking APY | [`/staking-apy-calculator/`](https://bs-crypto-tools.netlify.app/staking-apy-calculator/) | APR to APY by compounding frequency, projected rewards |

Plus 7 [guides](https://bs-crypto-tools.netlify.app/guides/), the [BS Crypto Arena](https://bs-crypto-tools.netlify.app/arena/) cross-traffic page, [llms.txt](https://bs-crypto-tools.netlify.app/llms.txt), and partner projects [Liquidity Radar](https://getliquidityradar.com/) / [monzero.cv](https://www.monzero.cv/) / [YouTube @CryptoToolsLab](https://www.youtube.com/@CryptoToolsLab).

## Architecture

- 100% static HTML, CSS, and JavaScript
- No backend, database, or build step
- Calculator math runs in the browser
- The gas-fee page reads public endpoints (`mempool.space`, public Ethereum RPC, DefiLlama prices, Alternative.me Fear & Greed)
- Shared sponsor/support UI lives in `assets/monetize.js`

Run locally from the repository root:

```bash
npx serve .
```

or

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/` (or the port printed by `npx serve`).

## Shared hub: `liquidity-radar/`

The [`liquidity-radar/`](liquidity-radar/) directory is reserved for collaborator [@bs-builds](https://github.com/bs-builds) for Liquidity Radar integration and shared analytics modules.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Bug reports and feature requests belong in [GitHub Issues](https://github.com/bsgptlab/crypto-tools-lab/issues). Security reports belong in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
