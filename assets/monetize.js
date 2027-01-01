/* Crypto Tools Lab — Centralized Zero-KYC Crypto-Payout Monetization Renderer (v3)
 * English (LTR), zero popups, zero modals, zero sticky spam bars, zero trackers, zero financial advice.
 * Edit PARTNER_CONFIG below to activate A-Ads BTC units and verified zero-KYC on-chain/swap referral links.
 */
(function () {
  "use strict";

  var PARTNER_CONFIG = {
    sponsorEmail: "bs.gpt.maus@gmail.com",
    sponsorSubject: "Sponsor Crypto Tools Lab (Direct Crypto)",

    // 1) A-Ads responsive BTC ad unit ID (zero-KYC, direct BTC / Lightning payout).
    // Leave empty ("") until activated — renders the Direct Crypto Sponsor banner cleanly with zero broken frames.
    aads_unit_id: "2467019",

    // 2) Contextual tool-matched zero-KYC crypto-payout partner links:
    // PnL & Position Size -> On-chain Perp DEX referral (e.g. GMX / Hyperliquid / Jupiter Perps)
    perps_ref_url: "",
    perps_partner_name: "On-Chain Perp DEX",
    perps_cta_label: "Trade Setup On-Chain",

    // DCA & Token FDV -> Non-custodial Swap / DCA affiliate (e.g. ChangeNOW / SimpleSwap / Jupiter DCA)
    swap_ref_url: "https://changenow.io?link_id=55bc621cf5ed64",
    swap_partner_name: "ChangeNOW",
    swap_cta_label: "Swap on ChangeNOW (No KYC)",

    // Secondary non-custodial swap partner (shown as a quiet text link under ChangeNOW on swap slots only)
    swap_secondary_ref_url: "https://simpleswap.io/?ref=0c2c62df446b",
    swap_secondary_partner_name: "SimpleSwap",
    swap_secondary_cta_label: "Or swap on SimpleSwap",

    // 2b) Extra contextual affiliate links (quiet text links inside the sponsored card)
    tradingview_ref_url: "https://www.tradingview.com/?aff_id=1178972",
    coinstats_ref_url: "https://coinstats.app/r/partner/?utm_source=CoinStatsAffiliate&utm_medium=aff&utm_campaign=inf&utm_id=CoinStatsAffiliate&fpr=crypto-tools-lab-34c879",

    // Live Market Pulse & Hub -> Direct Crypto Sponsor CTA
    sponsor_cta: "mailto:bs.gpt.maus@gmail.com?subject=Sponsor%20Crypto%20Tools%20Lab%20(Direct%20Crypto)",

    // 3) Verified public receive-only payout addresses (strictly isolated project wallets)
    wallets: [
      { label: "EVM", network: "ETH / ARB / BASE / POL / BNB", address: "0xDAeFa46C6b3097B322c21ff275bca3838A36A29b" },
      { label: "BTC", network: "Bitcoin SegWit", address: "bc1qtnfy5p0hppl8udewk0wqcj4jsgpqcgmwv562f6" },
      { label: "SOL", network: "Solana", address: "5Ci6bW6dz9PYyHaocEzdJepS5PFE9bGDZViE5iw8yyXs" },
      { label: "TRX", network: "Tron TRC-20", address: "TJByrW8GohK34x2psex9FFekM8KUdgVhdx" }
    ]
  };

  window.BS_PARTNER_CONFIG = PARTNER_CONFIG;

  var PAGE_SLOTS = {
    "hub": {
      kind: "sponsor",
      badge: "DIRECT CRYPTO SPONSOR",
      title: "Sponsor Crypto Tools Lab — Direct On-Chain Placement",
      description: "Reach self-custody and active crypto traders across 11 free client-side tools with zero popups, zero ad trackers, and direct crypto settlement.",
      fallbackCtaLabel: "Book Sponsor Slot",
      fallbackCtaUrl: PARTNER_CONFIG.sponsor_cta
    },
    "pnl": {
      kind: "perps",
      badge: "PERP EXECUTION PARTNER",
      title: "Executing This Trade Setup On-Chain?",
      description: "Compare maker/taker fee impact before opening spot or perpetual positions. High-intent placement for zero-KYC on-chain perpetual DEXs and fee-rebate partners.",
      activeTitle: "Trade This Setup On-Chain — Lower Fee Impact",
      activeDesc: "Verified non-custodial perpetual execution partner. Always verify funding rates, slippage, and liquidation price before entering.",
      fallbackCtaLabel: "Sponsor PnL Slot (Crypto)",
      fallbackCtaUrl: "mailto:" + PARTNER_CONFIG.sponsorEmail + "?subject=" + encodeURIComponent("Sponsor PnL Calculator Slot (Direct Crypto)")
    },
    "position": {
      kind: "perps",
      badge: "RISK & PERP PARTNER",
      title: "Sized Your Risk & Stop-Loss? Execute Cleanly On-Chain",
      description: "Reach disciplined traders at the exact moment they calculate position size and R:R. Clean static partner placement — zero popups, direct crypto settlement.",
      activeTitle: "Execute With Exact Position Sizing On-Chain",
      activeDesc: "Verified non-custodial perpetual DEX partner. Keep leverage conservative and verify stop-loss execution on-chain.",
      fallbackCtaLabel: "Sponsor Position Slot (Crypto)",
      fallbackCtaUrl: "mailto:" + PARTNER_CONFIG.sponsorEmail + "?subject=" + encodeURIComponent("Sponsor Position Size Slot (Direct Crypto)")
    },
    "dca": {
      kind: "swap",
      badge: "NON-CUSTODIAL SWAP / DCA",
      title: "Building a Long-Term DCA Position Without Custodial Lock-In?",
      description: "Ideal placement for non-custodial crypto swap services, on-chain DCA routers, and self-custody wallet partners.",
      activeTitle: "Run Non-Custodial Swaps for Your DCA Plan",
      activeDesc: "Direct wallet-to-wallet swap partner with no account custody. Always verify network fees and receiving address before confirming.",
      fallbackCtaLabel: "Sponsor DCA Slot (Crypto)",
      fallbackCtaUrl: "mailto:" + PARTNER_CONFIG.sponsorEmail + "?subject=" + encodeURIComponent("Sponsor DCA Calculator Slot (Direct Crypto)")
    },
    "gas": {
      kind: "sponsor",
      badge: "DIRECT SPONSOR — LIVE PULSE",
      title: "Moving BTC or ETH? Feature Your Wallet or Bridge Here",
      description: "Traders check live sat/vB, Gwei, and Fear & Greed right before broadcasting transactions. Weekly direct crypto sponsor slot available.",
      fallbackCtaLabel: "Sponsor Live Pulse (Crypto)",
      fallbackCtaUrl: "mailto:" + PARTNER_CONFIG.sponsorEmail + "?subject=" + encodeURIComponent("Sponsor Live Market Pulse Slot (Direct Crypto)")
    },
    "fdv": {
      kind: "swap",
      badge: "DEX & TOKEN SWAP PARTNER",
      title: "Evaluating Token Supply Overhang & Unlock Dilution?",
      description: "Reach token researchers checking FDV/MCap ratios and dilution math. Built for non-custodial swap aggregators and analytics sponsors.",
      activeTitle: "Swap Tokens Non-Custodially After Checking FDV",
      activeDesc: "Non-custodial swap partner for cross-chain and on-chain execution. Always check liquidity depth and unlock schedules first.",
      fallbackCtaLabel: "Sponsor FDV Slot (Crypto)",
      fallbackCtaUrl: "mailto:" + PARTNER_CONFIG.sponsorEmail + "?subject=" + encodeURIComponent("Sponsor FDV Calculator Slot (Direct Crypto)")
    },
    "liquidation": { kind: "perps", badge: "PERP EXECUTION PARTNER", title: "Know Your Liquidation Price Before You Enter?", description: "High-intent placement for non-custodial perpetual DEXs and fee-rebate partners, beside liquidation and funding math.", activeTitle: "Trade With Your Liquidation Price in View", activeDesc: "Verified non-custodial perpetual execution partner. Always verify funding rates and liquidation price before entering.", fallbackCtaLabel: "Sponsor Liquidation Slot (Crypto)", fallbackCtaUrl: "mailto:" + PARTNER_CONFIG.sponsorEmail + "?subject=" + encodeURIComponent("Sponsor Liquidation Calculator Slot (Direct Crypto)") },
    "explorer": { kind: "sponsor", badge: "WALLET / EXPLORER PARTNER", title: "Checking a Wallet or Transaction?", description: "Clean static placement for self-custody wallets and block-explorer tools. Zero popups, direct crypto settlement.", fallbackCtaLabel: "Sponsor Explorer Slot (Crypto)", fallbackCtaUrl: "mailto:" + PARTNER_CONFIG.sponsorEmail + "?subject=" + encodeURIComponent("Sponsor Wallet Explorer Slot (Direct Crypto)") },
    "calendar": { kind: "sponsor", badge: "DIRECT SPONSOR — MACRO CALENDAR", title: "Traders Plan Around These Dates", description: "Weekly direct crypto sponsor slot beside verified 2027 FOMC, CPI, jobs and PCE dates.", fallbackCtaLabel: "Sponsor Calendar Slot (Crypto)", fallbackCtaUrl: "mailto:" + PARTNER_CONFIG.sponsorEmail + "?subject=" + encodeURIComponent("Sponsor Macro Calendar Slot (Direct Crypto)") },
    "redflag": { kind: "sponsor", badge: "SECURITY / DUE-DILIGENCE PARTNER", title: "Checking a Token Before You Buy?", description: "Placement for token-security, audit and due-diligence tools beside an 18-question red-flag checklist.", fallbackCtaLabel: "Sponsor Checklist Slot (Crypto)", fallbackCtaUrl: "mailto:" + PARTNER_CONFIG.sponsorEmail + "?subject=" + encodeURIComponent("Sponsor Red-Flag Checklist Slot (Direct Crypto)") },
    "impermanent-loss-calculator": { kind: "swap", badge: "DEX / LP PARTNER", title: "Providing Liquidity? Check the Break-Even Fees First", description: "Ideal placement for DEX and liquidity-pool partners beside impermanent-loss math.", activeTitle: "Swap or Provide Liquidity Non-Custodially", activeDesc: "Direct wallet-to-wallet swap partner with no account custody. Always verify pool fees and price range first.", fallbackCtaLabel: "Sponsor IL Slot (Crypto)", fallbackCtaUrl: "mailto:" + PARTNER_CONFIG.sponsorEmail + "?subject=" + encodeURIComponent("Sponsor Impermanent Loss Slot (Direct Crypto)") },
    "staking-apy-calculator": { kind: "sponsor", badge: "STAKING / YIELD PARTNER", title: "Comparing Staking Yields?", description: "Placement for staking and yield partners beside APR-to-APY conversion. Always verify lock-up and validator risk.", fallbackCtaLabel: "Sponsor Staking Slot (Crypto)", fallbackCtaUrl: "mailto:" + PARTNER_CONFIG.sponsorEmail + "?subject=" + encodeURIComponent("Sponsor Staking APY Slot (Direct Crypto)") },
    "arena": { kind: "sponsor", badge: "DIRECT CRYPTO SPONSOR", title: "Sponsor Crypto Tools Lab — Direct On-Chain Placement", description: "Reach crypto traders and players across 11 free client-side tools and a free browser arena. Zero popups, direct crypto settlement.", fallbackCtaLabel: "Book Sponsor Slot", fallbackCtaUrl: PARTNER_CONFIG.sponsor_cta }
  };

  function injectStyles() {
    if (document.getElementById("bs-monetize-css")) return;
    var style = document.createElement("style");
    style.id = "bs-monetize-css";
    style.textContent = [
      "#bs-native-sponsor{margin-top:16px;min-height:116px;}",
      ".bs-sp-card{display:flex;flex-direction:column;gap:10px;padding:15px 16px;border-radius:11px;background:linear-gradient(180deg,rgba(24,33,51,0.84),rgba(15,22,36,0.94));border:1px solid rgba(34,211,238,0.22);box-shadow:0 4px 18px rgba(0,0,0,0.18);min-height:116px;}",
      ".bs-sp-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}",
      ".bs-sp-tag{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:0.68rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#93a3bc;background:rgba(147,163,188,0.1);border:1px solid rgba(147,163,188,0.22);padding:2px 7px;border-radius:5px;}",
      ".bs-sp-badge{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:0.68rem;font-weight:700;letter-spacing:0.06em;color:#22d3ee;}",
      ".bs-sp-body{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;}",
      ".bs-sp-copy{flex:1 1 240px;min-width:0;}",
      ".bs-sp-title{font-size:0.94rem;font-weight:700;color:#eef2f8;margin-bottom:3px;line-height:1.35;}",
      ".bs-sp-desc{font-size:0.82rem;color:#93a3bc;line-height:1.45;}",
      ".bs-sp-actions{display:flex;flex-direction:column;align-items:flex-end;gap:6px;flex-shrink:0;}",
      ".bs-sp-cta{display:inline-flex;align-items:center;justify-content:center;padding:8px 14px;border-radius:8px;font-size:0.82rem;font-weight:700;color:#081018;background:linear-gradient(135deg,#22d3ee,#10b981);text-decoration:none;white-space:nowrap;transition:opacity 0.15s;}",
      ".bs-sp-cta:hover{opacity:0.9;text-decoration:none;}",
      ".bs-sp-self{font-size:0.72rem;color:#93a3bc;text-decoration:none;}",
      ".bs-sp-self:hover{color:#22d3ee;text-decoration:underline;}",
      "#bs-footer-strip{margin-top:20px;}",
      ".bs-aads-wrap{display:flex;justify-content:center;align-items:center;padding:10px;border-radius:10px;background:rgba(18,24,38,0.92);border:1px solid #243047;margin-bottom:12px;}",
      ".bs-direct-card{display:flex;flex-direction:column;gap:12px;padding:16px 18px;border-radius:12px;background:rgba(18,24,38,0.94);border:1px solid #243047;}",
      ".bs-dc-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;}",
      ".bs-dc-title-wrap{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}",
      ".bs-dc-pill{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:0.66rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#10b981;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.32);padding:2px 7px;border-radius:5px;}",
      ".bs-dc-title{font-size:0.92rem;font-weight:700;color:#eef2f8;}",
      ".bs-dc-sub{font-size:0.8rem;color:#93a3bc;line-height:1.45;}",
      ".bs-dc-mail{display:inline-flex;align-items:center;padding:6px 12px;border-radius:7px;font-size:0.78rem;font-weight:700;color:#22d3ee;background:rgba(6,182,212,0.12);border:1px solid rgba(34,211,238,0.35);text-decoration:none;white-space:nowrap;}",
      ".bs-dc-mail:hover{background:rgba(6,182,212,0.22);text-decoration:none;}",
      ".bs-wallet-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;}",
      ".bs-wallet-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:8px;background:#0f1624;border:1px solid #243047;min-width:0;}",
      ".bs-wallet-meta{display:flex;flex-direction:column;min-width:0;flex:1;}",
      ".bs-wallet-chain{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:0.68rem;font-weight:700;color:#22d3ee;letter-spacing:0.04em;}",
      ".bs-wallet-addr{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:0.72rem;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".bs-copy-btn{flex-shrink:0;cursor:pointer;padding:5px 9px;border-radius:6px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:0.7rem;font-weight:700;color:#eef2f8;background:#182133;border:1px solid #334566;transition:border-color 0.15s,color 0.15s;}",
      ".bs-copy-btn:hover{border-color:#22d3ee;color:#22d3ee;}",
      ".bs-copy-btn.copied{border-color:#10b981;color:#10b981;}",
      "@media(max-width:680px){.bs-sp-actions{align-items:flex-start;}}"
    ].join("");
    document.head.appendChild(style);
  }

  function detectPageKey() {
    var path = (window.location && window.location.pathname ? window.location.pathname : "").toLowerCase();
    if (path.indexOf("pnl-calculator") !== -1) return "pnl";
    if (path.indexOf("position-size") !== -1) return "position";
    if (path.indexOf("dca-calculator") !== -1) return "dca";
    if (path.indexOf("gas-fee") !== -1) return "gas";
    if (path.indexOf("fdv-dilution") !== -1) return "fdv";
    return "hub";
  }

  function isExternal(url) {
    return /^https?:\/\//i.test(url || "");
  }

  function makeLink(url, text, cls) {
    var a = document.createElement("a");
    a.href = url;
    a.textContent = text;
    if (cls) a.className = cls;
    if (isExternal(url)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer sponsored";
    }
    return a;
  }

  function copyAddress(text, btn) {
    function markCopied() {
      var prev = btn.textContent;
      btn.textContent = "Copied";
      btn.classList.add("copied");
      setTimeout(function () {
        btn.textContent = prev;
        btn.classList.remove("copied");
      }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(function () {
        fallbackCopy(text, markCopied);
      });
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function fallbackCopy(text, onDone) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    onDone();
  }

  function renderNativeCard() {
    var el = document.getElementById("bs-native-sponsor");
    if (!el) return;
    var pageKey = el.getAttribute("data-slot") || detectPageKey();
    var slot = PAGE_SLOTS[pageKey] || PAGE_SLOTS.hub;

    var ctaUrl = slot.fallbackCtaUrl;
    var ctaLabel = slot.fallbackCtaLabel;
    var titleText = slot.title;
    var descText = slot.description;

    if (slot.kind === "perps" && isExternal(PARTNER_CONFIG.perps_ref_url)) {
      ctaUrl = PARTNER_CONFIG.perps_ref_url;
      ctaLabel = PARTNER_CONFIG.perps_cta_label;
      titleText = slot.activeTitle || titleText;
      descText = slot.activeDesc || descText;
    } else if (slot.kind === "swap" && isExternal(PARTNER_CONFIG.swap_ref_url)) {
      ctaUrl = PARTNER_CONFIG.swap_ref_url;
      ctaLabel = PARTNER_CONFIG.swap_cta_label;
      titleText = slot.activeTitle || titleText;
      descText = slot.activeDesc || descText;
    }

    var card = document.createElement("aside");
    card.className = "bs-sp-card";
    card.setAttribute("aria-label", "Sponsored Partner");

    var top = document.createElement("div");
    top.className = "bs-sp-top";
    var tag = document.createElement("span");
    tag.className = "bs-sp-tag";
    tag.textContent = "SPONSORED";
    var badge = document.createElement("span");
    badge.className = "bs-sp-badge";
    badge.textContent = slot.badge;
    top.appendChild(tag);
    top.appendChild(badge);

    var body = document.createElement("div");
    body.className = "bs-sp-body";

    var copy = document.createElement("div");
    copy.className = "bs-sp-copy";
    var title = document.createElement("div");
    title.className = "bs-sp-title";
    title.textContent = titleText;
    var desc = document.createElement("div");
    desc.className = "bs-sp-desc";
    desc.textContent = descText;
    copy.appendChild(title);
    copy.appendChild(desc);

    var actions = document.createElement("div");
    actions.className = "bs-sp-actions";
    actions.appendChild(makeLink(ctaUrl, ctaLabel, "bs-sp-cta"));
    if (slot.kind === "swap" && isExternal(PARTNER_CONFIG.swap_secondary_ref_url)) {
      actions.appendChild(makeLink(PARTNER_CONFIG.swap_secondary_ref_url, PARTNER_CONFIG.swap_secondary_cta_label, "bs-sp-self"));
    }
    var EXTRA = {
      pnl: [[PARTNER_CONFIG.tradingview_ref_url, "Chart it on TradingView"]],
      position: [[PARTNER_CONFIG.tradingview_ref_url, "Plan entries on TradingView"]],
      liquidation: [[PARTNER_CONFIG.tradingview_ref_url, "Check levels on TradingView"]],
      calendar: [[PARTNER_CONFIG.tradingview_ref_url, "Track the market on TradingView"]],
      dca: [[PARTNER_CONFIG.coinstats_ref_url, "Track your DCA portfolio on CoinStats"]],
      explorer: [[PARTNER_CONFIG.coinstats_ref_url, "Track wallets on CoinStats"]],
      fdv: [[PARTNER_CONFIG.coinstats_ref_url, "Track tokens on CoinStats"]]
    };
    (EXTRA[pageKey] || []).forEach(function (x) {
      if (isExternal(x[0])) actions.appendChild(makeLink(x[0], x[1], "bs-sp-self"));
    });
    actions.appendChild(makeLink(PARTNER_CONFIG.sponsor_cta, "Direct crypto sponsorship", "bs-sp-self"));

    body.appendChild(copy);
    body.appendChild(actions);
    card.appendChild(top);
    card.appendChild(body);

    el.innerHTML = "";
    el.appendChild(card);
  }

  function renderFooterStrip() {
    var el = document.getElementById("bs-footer-strip");
    if (!el) return;
    el.innerHTML = "";

    // Optional A-Ads responsive BTC unit (only mounted when aads_unit_id is configured)
    var unitId = (PARTNER_CONFIG.aads_unit_id || "").trim();
    if (/^[0-9]+$/.test(unitId)) {
      var adWrap = document.createElement("div");
      adWrap.className = "bs-aads-wrap";
      var iframe = document.createElement("iframe");
      iframe.setAttribute("data-aa", unitId);
      iframe.src = "https://acceptable.a-ads.com/" + unitId + "/?size=Adaptive";
      iframe.title = "Crypto Advertisement";
      iframe.style.width = "100%";
      iframe.style.minHeight = "90px";
      iframe.style.border = "0";
      iframe.style.padding = "0";
      iframe.style.overflow = "hidden";
      iframe.style.maxWidth = "728px";
      iframe.style.display = "block";
      iframe.style.margin = "auto";
      iframe.style.backgroundColor = "transparent";
      adWrap.appendChild(iframe);
      el.appendChild(adWrap);
    }

    // Transparent Direct Crypto Sponsor card with copy-to-clipboard receive-only addresses
    var card = document.createElement("aside");
    card.className = "bs-direct-card";
    card.setAttribute("aria-label", "Sponsor Crypto Tools Lab");

    var head = document.createElement("div");
    head.className = "bs-dc-head";

    var titleWrap = document.createElement("div");
    titleWrap.className = "bs-dc-title-wrap";
    var pill = document.createElement("span");
    pill.className = "bs-dc-pill";
    pill.textContent = "DIRECT CRYPTO";
    var title = document.createElement("span");
    title.className = "bs-dc-title";
    title.textContent = "Sponsor Crypto Tools Lab (Direct Crypto — Zero Middlemen)";
    titleWrap.appendChild(pill);
    titleWrap.appendChild(title);

    head.appendChild(titleWrap);
    head.appendChild(makeLink(PARTNER_CONFIG.sponsor_cta, PARTNER_CONFIG.sponsorEmail, "bs-dc-mail"));

    var sub = document.createElement("div");
    sub.className = "bs-dc-sub";
    sub.textContent = "Book a clean static sponsor slot or support ongoing free tools directly on-chain (receive-only public wallets). Email your tx hash and link to " + PARTNER_CONFIG.sponsorEmail + ".";

    var grid = document.createElement("div");
    grid.className = "bs-wallet-grid";

    PARTNER_CONFIG.wallets.forEach(function (w) {
      var item = document.createElement("div");
      item.className = "bs-wallet-item";

      var meta = document.createElement("div");
      meta.className = "bs-wallet-meta";
      var chain = document.createElement("span");
      chain.className = "bs-wallet-chain";
      chain.textContent = w.label + " · " + w.network;
      var addr = document.createElement("span");
      addr.className = "bs-wallet-addr";
      addr.textContent = w.address;
      addr.title = w.address;
      meta.appendChild(chain);
      meta.appendChild(addr);

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bs-copy-btn";
      btn.textContent = "Copy";
      btn.setAttribute("aria-label", "Copy " + w.label + " address");
      btn.addEventListener("click", function () { copyAddress(w.address, btn); });

      item.appendChild(meta);
      item.appendChild(btn);
      grid.appendChild(item);
    });

    card.appendChild(head);
    card.appendChild(sub);
    card.appendChild(grid);
    el.appendChild(card);
  }

  function init() {
    injectStyles();
    renderNativeCard();
    renderFooterStrip();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
