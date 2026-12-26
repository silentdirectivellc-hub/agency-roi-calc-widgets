# Agency ROI Calculator Widgets (`CalcEmbed`)

Zero-dependency, copy-paste embeddable ROI calculators for B2B agencies, media buyers, home-service marketing teams, and CFO advisory desks — maintained by **Silent Directive LLC**.

- **Live Interactive Builder & All 4 Calculators:** [https://bm16-calcembed.pages.dev/](https://bm16-calcembed.pages.dev/)
- **1-Line Hosted Embed Loader:** `https://bm16-calcembed.pages.dev/embed.js`
- **Included Free Open-Source Templates (MIT):**
  1. [`templates/roas-leak.html`](templates/roas-leak.html) — Paid Ads Attribution & ROAS Leak Calculator
  2. [`templates/missed-call-roi.html`](templates/missed-call-roi.html) — Home-Service Missed-Call & Slow-Quote Recovery Calculator
- **Additional Hosted Calculators on CalcEmbed:**
  3. [Q1 2027 CFO Cost-Recovery & Merchant/SaaS Fee Leak Calculator (`BrokerBridge`)](https://bm16-calcembed.pages.dev/widgets/cfo-cost-recovery.html)
  4. [B2B Outbound Pipeline & Show-Rate ROI Calculator](https://bm16-calcembed.pages.dev/widgets/b2b-pipeline-roi.html)

---

## 1-Line Embed (Webflow, WordPress, Framer, or Static HTML)

Paste one `<script>` tag anywhere on a client landing page or agency pitch deck. The loader automatically injects an auto-resizing iframe (`postMessage`) with zero external JS libraries:

```html
<script
  src="https://bm16-calcembed.pages.dev/embed.js"
  data-widget="roas-leak"
  data-accent="#0f5c4d"
  data-cta-url="https://youragency.com/audit"
  data-cta-label="Request attribution audit">
</script>
```

### Supported Attributes

| Attribute | Required | Description |
| :--- | :--- | :--- |
| `data-widget` | Yes | `roas-leak`, `missed-call-roi`, `cfo-cost-recovery`, or `b2b-pipeline-roi` |
| `data-accent` | No | 6-digit hex color (for example `#1d4ed8`). Button text contrast adjusts automatically. |
| `data-cta-url` | No | Your agency booking or audit URL (`https://` or `mailto:`). |
| `data-cta-label` | No | Custom button label (up to 48 characters). |
| `data-target` | No | Optional CSS selector (for example `#roi-mount`) to place the calculator into a specific container. |

See [`examples/agency-landing-page.html`](examples/agency-landing-page.html) for a complete minimal page.

---

## Self-Hosting vs. White-Label Agency Pack

| Option | Price | Includes |
| :--- | :--- | :--- |
| **Free Open-Source & Hosted Embed** | `$0` | Open-source `embed.js` + 2 MIT standalone templates + all 4 hosted widgets with a quiet `Powered by CalcEmbed` link |
| **White-Label Agency Pack** | **`$49` one-time** | Clean ZIP with **all 4** white-label standalone HTML calculators, white-label `embed.js`, zero backlink, zero partner links, unlimited client sites, zero recurring fees |
| **Pro Hosted Embed** | `$29 / month` | Edge-hosted white-label CDN delivery, locked agency presets, quarterly benchmark updates |

Configure your snippet live or order the `$49` White-Label Pack at **[https://bm16-calcembed.pages.dev/](https://bm16-calcembed.pages.dev/)** (contact: `silentdirectivellc@gmail.com`).

---

## Compliance & Disclosures

- Free hosted calculators that display third-party software recommendations include explicit **FTC `16 CFR Part 255`** referral disclosures and `rel="noopener noreferrer sponsored"` link attributes.
- Calculator outputs are illustrative planning estimates derived from user-supplied assumptions and do not constitute financial, tax, or legal advice.
- License: [MIT](LICENSE) for the open-source loader and free templates in this repository.
