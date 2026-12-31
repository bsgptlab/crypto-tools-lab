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
