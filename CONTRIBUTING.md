# Contributing

Thanks for helping improve Crypto Tools Lab.

## How to contribute

1. Open an issue describing the bug or change, unless a maintainer already filed one.
2. Fork the repository and create a branch from `main`.
3. Keep pages static: HTML, CSS, and vanilla JavaScript only. Do not add a backend, tracker, or build step unless the change is discussed first.
4. Preserve English LTR markup (`lang="en"` and `dir="ltr"`).
5. Do not commit secrets, API keys, private keys, personal email addresses, or private network addresses.
6. Open a pull request against `main` with a short summary of the change and how you checked it.

## Local check

```bash
python3 -m http.server 8080
```

Load the hub and each calculator path, then confirm inputs still compute and pages remain usable without a network connection except for the live fee feeds.

## Reserved directory

`liquidity-radar/` is reserved for collaborator `@bs-builds`. Coordinate there before adding Liquidity Radar or shared analytics modules.

## Contact

Use [GitHub Issues](https://github.com/bsgptlab/crypto-tools-lab/issues) for project discussion.
