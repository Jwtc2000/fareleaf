<p align="center">
<b>English</b> ·
<a href="./translations/README.ar.md">العربية</a> ·
<a href="./translations/README.de.md">Deutsch</a> ·
<a href="./translations/README.es.md">Español</a> ·
<a href="./translations/README.fr.md">Français</a> ·
<a href="./translations/README.it.md">Italiano</a> ·
<a href="./translations/README.pt.md">Português (Brasil)</a> ·
<a href="./translations/README.pt-PT.md">Português (Portugal)</a> ·
<a href="./translations/README.hi.md">हिन्दी</a> ·
<a href="./translations/README.ja.md">日本語</a> ·
<a href="./translations/README.ko.md">한국어</a> ·
<a href="./translations/README.zh.md">简体中文</a> ·
<a href="./translations/README.zh-Hant.md">繁體中文</a>
</p>

<div align="center">

<a href="https://fareleaf.com"><img src="./assets/readme/hero.svg" width="100%" alt="Fareleaf. Trip receipts in, a finished expense report out. Free, no account, nothing uploaded. Paper receipts drift down like leaves and settle into an expense report, one row at a time."></a>

<a href="https://fareleaf.com"><img src="./assets/readme/open.svg" height="52" alt="Open Fareleaf"></a>

[What it does](#what-it-does) · [Privacy](#your-receipts-stay-with-you) · [Install](#put-it-on-your-home-screen) · [Run the code](#run-the-code) · [License](#license)

[![Build, test, and deploy](https://github.com/Jwtc2000/fareleaf/actions/workflows/deploy.yml/badge.svg)](https://github.com/Jwtc2000/fareleaf/actions/workflows/deploy.yml)

</div>

Expense reports get filed late because they are tedious. The receipts pile up until the trip is over, and then
someone has to rebuild every merchant, date and total from a stack of fading paper.

Fareleaf does that part while you travel. Photograph each receipt as you get it, and at the end of the trip export one
PDF, ready for whatever expense system your work uses. It runs in the browser on a phone or a laptop.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/readme/demo-still.webp">
  <img src="./assets/readme/demo.webp" width="100%" alt="A recording of the app. A coffee receipt is scanned and its details fill in, six more receipts are added at once, the trip appears sorted by day, and it is exported as a PDF.">
</picture>

<p align="center"><sub>The real app, recorded with made-up receipts.</sub></p>

## What it does

<p align="center">
<img src="./assets/readme/tile-read.svg" width="49%" alt="Reads the receipt for you: merchant, date, time and total">
<img src="./assets/readme/tile-many.svg" width="49%" alt="Adds a whole trip at once">
<img src="./assets/readme/tile-sort.svg" width="49%" alt="Sorts itself, day by day">
<img src="./assets/readme/tile-meals.svg" width="49%" alt="Tracks the meal allowance: what is left each day">
<img src="./assets/readme/tile-languages.svg" width="49%" alt="Reads receipts from abroad">
<img src="./assets/readme/tile-offline.svg" width="49%" alt="Works with no signal">
</p>

- **Reads the receipt.** Take a photo, or choose a photo or a PDF of one or more pages. The merchant, date, time and
  total are filled in for you to check. A PDF that carries its own text is read from that text, not from a picture of it.
- **Takes emailed receipts.** Copy an email and paste it, or add a saved email file. The app reads its text, keeps it as a
  page of the report, and adds the receipts attached to it. On a computer you can also drop files onto the page.
- **Adds many at once.** Choose a week of photos and PDFs together. A list at the end shows which ones to look at:
  missing details, odd dates, possible duplicates and files that wouldn't open.
- **Keeps the trip in order.** Expenses sort by date, then time. A receipt scanned from the home screen goes into the
  report whose dates cover it.
- **Tracks meals.** Set a daily allowance, and each day shows what is left of it. Leave out the meals your company
  skips on the first and last day. During a trip, today's figure is at the top of the home screen.
- **Handles other countries.** It reads receipts in English, French, Spanish, German, Italian, Portuguese, Dutch,
  Japanese and Chinese, and asks when a date such as 03/11 could mean two things. It looks up the
  exchange rate for each receipt's date at [Frankfurter](https://frankfurter.dev), which is based on central bank
  rates. You can enter your own rate, or exactly what your card was charged, and choose the currency your totals are in.
- **Adds up mileage.** Enter how far you drove and the rate your company pays per mile or kilometer. The report shows
  how the amount was worked out. It doesn't track where you are.
- **Exports a report people can check.** The PDF opens with a summary and the total, then gives every receipt its own
  page. There is a CSV for spreadsheets too, and a screen for copying each expense into Oracle or another system.
- **Speaks eleven languages.** The app's screens are in English, Spanish, French, German, Italian, Portuguese (Brazil's
  or Portugal's), Hindi, Japanese, Korean, Chinese (simplified or traditional) or Arabic. Exported reports
  are in English or any of the others, whichever you pick.
  [Help improve the translations](./translations/README.md).
- **Works offline.** The app opens and shows your reports with no connection. Reading photos works offline once the text
  reader has downloaded, which starts by itself a few seconds after you first accept the terms. PDFs work offline after
  the first one you add.

## Your receipts stay with you

<img src="./assets/readme/privacy.svg" width="100%" alt="The app comes in from fareleaf.com. On your phone or laptop, a receipt goes from photo, to text recognition, to browser storage, to a PDF or CSV report. The report leaves only when you send it.">

A receipt can show part of a card number, and where you were and when. Some receipt apps read the picture on a company's
servers, and from the outside you can't tell where it went. Fareleaf has no server that takes receipts, and the code is
here to read.

- **No account, no ads, no tracking, and no analytics in the app.** It uses the network to load and update itself
  from fareleaf.com, and to look up exchange rates at Frankfurter. That request holds currencies and dates, never a
  receipt, a merchant or an amount, and you can turn it off. The site's host, Cloudflare, shows the author figures about those requests; the
  [Privacy Policy](https://fareleaf.com/docs/privacy.html#loading) says which.
- **The browser is told to hold it to that.** A
  [Content-Security-Policy](./SECURITY.md) limits the app's background requests to its own address and the one for exchange rates.
  [A test](./src/csp.test.ts) fails if that policy goes missing from a build.
- **The limits are written down.** Stored receipts are not encrypted by the app, so your device's screen lock and disk
  encryption are what protect them. [SECURITY.md](./SECURITY.md) covers this and the rest.

> [!TIP]
> Receipts live in one browser on one device. **Back up now**, on the app's home screen, saves everything to a file
> that you can restore later or on another device.

## Put it on your home screen

- **iPhone:** open [fareleaf.com](https://fareleaf.com) in Safari, then **Share** → **Add to Home Screen**. It may be under **View More**.
- **Android:** open [fareleaf.com](https://fareleaf.com) in Chrome, then **⋮** → **Install** or **Add to Home screen**.

On an iPhone, install it before you add receipts. The installed app and Safari keep separate storage.

## Under the hood

Fareleaf is a Progressive Web App: a website that installs and works offline like an app. There is no backend.

| Part | Built with |
| --- | --- |
| Screens | React 19, TypeScript, Vite |
| Reading photos | [PP-OCRv6](https://github.com/PaddlePaddle/PaddleOCR) on [ONNX Runtime](https://github.com/microsoft/onnxruntime), with [Tesseract.js](https://github.com/naptha/tesseract.js) as the backup, all compiled to WebAssembly |
| Reading PDFs | [PDF.js](https://github.com/mozilla/pdf.js) |
| Storage | IndexedDB, the browser's own database |
| PDF export | [jsPDF](https://github.com/parallax/jsPDF) |
| Offline | A service worker, from `vite-plugin-pwa` |

Two separate systems check every change before it can reach `main`, and every merge to `main` goes live:

```mermaid
flowchart LR
  PR([Pull request]) --> A[GitHub Actions<br>types, tests, build,<br>dependency audit]
  PR --> J[Jenkins<br>secrets, code scan,<br>supply chain]
  A --> M{Both pass?}
  J --> M
  M -->|yes| B[main]
  B --> C([fareleaf.com])
  classDef green fill:#14532d,stroke:#14532d,color:#fff
  classDef slate fill:#27506b,stroke:#27506b,color:#fff
  classDef copper fill:#92450c,stroke:#92450c,color:#fff
  class PR,C green
  class A,J slate
  class M,B copper
```

<details>
<summary><b>What each check looks for</b></summary>

<br>

| Where | Check | Tool |
| --- | --- | --- |
| GitHub Actions | Types, tests and a full production build | TypeScript, Vitest, Vite |
| GitHub Actions | Known vulnerabilities, on every change and once a day | `npm audit` |
| Jenkins | Passwords and keys committed by mistake, in the files and in the history | [gitleaks](https://github.com/gitleaks/gitleaks) |
| Jenkins | Risky code patterns, including the OWASP Top Ten | [semgrep](https://semgrep.dev/) |
| Jenkins | Unsafe settings in the GitHub workflows | [zizmor](https://github.com/zizmorcore/zizmor) |
| Jenkins | Dependencies, against the OSV (Open Source Vulnerabilities) database | [osv-scanner](https://github.com/google/osv-scanner) |
| Jenkins | The build agent's Dockerfile | [hadolint](https://github.com/hadolint/hadolint) |

Every GitHub Action is pinned to an exact commit, and updates wait seven days before they are proposed.
Requiring both systems is a setting on GitHub, not a file here, so the repository alone can't prove that it is on.
[ci/README.md](./ci/README.md) has the details.

</details>

<details>
<summary><b>How the text and PDF readers are served</b></summary>

<br>

The build copies the readers out of `node_modules` and serves them from the app's own address, never from a content
delivery network ([text reader](./scripts/copy-reader-assets.mjs), [its backup](./scripts/copy-tesseract-assets.mjs), [PDF reader](./scripts/copy-pdfjs-assets.mjs)). They are too large to
download at install, so each one is saved the first time it is used. The text readers are fetched
early, in the background, unless the connection is set to save data ([`src/readerSetup.ts`](./src/readerSetup.ts)). The backup includes LZW code from
libtiff that was developed by the University of California, Berkeley.

</details>

## Run the code

You need [Node.js](https://nodejs.org) 26 or later.

```bash
git clone https://github.com/Jwtc2000/fareleaf.git
cd fareleaf
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the app and reloads it as you edit |
| `npm run build` | Builds the real thing into `dist/` |
| `npm run preview` | Serves that build |
| `npm test` | Runs the tests |
| `npm run typecheck` | Checks the types |

> [!WARNING]
> **Use made-up receipts with `npm run dev`.** The Content-Security-Policy is switched off there so that edits can reload.
> To try real receipts on your own copy, use `npm run build` and then `npm run preview`.

The camera needs HTTPS or `localhost`, so to test on a phone, put `dist/` on any static host.

Want to help? [CONTRIBUTING.md](./CONTRIBUTING.md) says what is useful and how to send it. Release notes are in
[CHANGELOG.md](./CHANGELOG.md), and the app shows its version under Menu → About.

<details>
<summary><b>New to GitHub? What this page is</b></summary>

<br>

To use Fareleaf you don't need anything here: just open [fareleaf.com](https://fareleaf.com). This page is where its
code is kept.

- **GitHub** is a website where people store and share code.
- **A repository** is one project's folder, with every file and the history of every change. You are looking at one.
- **Git** is the system that records that history, so any change can be traced or undone.
- **A branch** is a separate copy to work on without touching the live version. The live version is `main`.
- **A pull request** proposes merging a branch into `main`, where it can be read and discussed first.
- **CI/CD** is the set of automatic checks that run on each pull request, and the automatic release after it is merged.

</details>

## License

The code is public under the [Apache License 2.0 with the Commons Clause](./LICENSE).

* **Companies and their employees may use Fareleaf for work, free of charge.** Using it to do your own expense reports, or your company's, is not selling it.
* **You may read, change and share the code**, and run your own copy.
* **You may not sell it.** That means charging others for a product or service whose value comes entirely or substantially from Fareleaf, such as a paid or paywalled copy, or paid hosting or support for it.

This is a summary; the [LICENSE](./LICENSE) file is what applies. Because of the limit on selling, Fareleaf is not "open source" as that term is usually defined. Versions before 1.32.0 were released under the Apache License 2.0 alone and stay available on those terms. Third-party components keep their own licenses, listed in [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).

## Forks and the Fareleaf Name

You are welcome to fork this project, change it, and share your version under the [license](./LICENSE). The license covers the code. It does not include the Fareleaf™ name, or the use of the logo or app icon to identify your version (see section 6 of the Apache License).

If you publish a fork, please:

* **Give it its own name, logo, and icon**, so nobody mistakes your version for this one. That includes the former name, Receipts Express.
* **Don't suggest that this project made or endorses it.**

This is about what people see: the app's name, logo, and icon, and what you call it in a listing or release. The repository name GitHub gives a fork, and identifiers inside the code such as `receipts-express`, are fine.

You can still say truthfully where it came from, for example "based on Fareleaf", and you should keep the copyright and license notices the license asks for. This section adds no conditions to the license. The [Terms of Use](https://fareleaf.com/docs/terms.html), section 18, say the same.

Fareleaf and the Fareleaf logo are trademarks of Jordan Campbell.

## Disclaimer

This is a personal project, built and maintained independently. It has no affiliation with, endorsement from, or approval by any employer, and it is not a production system operated by or for any organization.

By design, all receipt data (images, extracted text, and report contents) stays on your device (see [SECURITY.md](./SECURITY.md) for exactly how). Exported PDFs, once you save or share them, are your responsibility to handle according to your own organization's data-handling rules. This app has no visibility into, or control over, what happens to a file after it leaves the app.

The same commitments are published as three pages, linked from the app under Menu → About. New users accept the first two once, before using the app:

* **[Privacy Policy](https://fareleaf.com/docs/privacy.html)**: what is stored on your device, what is never collected, and what goes over the network.
* **[Terms of Use](https://fareleaf.com/docs/terms.html)**: no affiliation, licensing, as-is with no warranty, Washington governing law, and what you're responsible for.
* **[Consumer Health Data Privacy Policy](https://fareleaf.com/docs/consumer-health-data.html)**: a separate page, because Washington's My Health My Data Act treats that link as its own requirement and a scanned pharmacy receipt is the kind of thing it contemplates.

The Privacy Policy covers what this code does, and what the site's host, Cloudflare, shows the author about visits. [`src/legalPages.test.ts`](./src/legalPages.test.ts) checks that the pages load nothing from outside, and that the browser storage keys the policy lists are the ones the app writes.

These pages are not a substitute for legal advice, and they have not been reviewed by an attorney.
