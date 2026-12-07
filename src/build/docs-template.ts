import { renderDocsClientScript } from "./docs-client-script.ts";

export function renderDocsHtml(): string {
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>Modern Jury Guidance — Offline Courthouse Workbench, 50 Playbooks &amp; Ethics Scanner</title>
  <meta name="description" content="100% offline, zero-code jury consulting workbench for Associate Jury Consultants: scrub juror PII before AI (ABA 512), analyze mock trials, run live voir dire strike grids with Batson / CA CCP § 231.7 guards, audit SJQs, and consult 50 ASTC/ABA playbooks.">
  <link rel="canonical" href="https://smithdak.github.io/modern-jury-guidance/">
  <link rel="icon" type="image/svg+xml" href="./assets/logo.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Modern Jury Guidance — Offline Courthouse &amp; Mock-Trial Workbench">
  <meta property="og:description" content="Zero-code offline jury consulting workbench, 50 playbooks, 10 privileged work-product templates, and 34-rule ethics/privilege/Batson scanner.">
  <meta property="og:url" content="https://smithdak.github.io/modern-jury-guidance/">
  <meta property="og:image" content="https://smithdak.github.io/modern-jury-guidance/assets/social-preview.svg">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Modern Jury Guidance — Offline Courthouse Workbench">
  <meta name="twitter:description" content="Runs 100% offline in browser RAM. Zero juror PII ever leaves your computer.">
  <meta name="twitter:image" content="https://smithdak.github.io/modern-jury-guidance/assets/social-preview.svg">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Modern Jury Guidance",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web Browser (Offline Local RAM), Node.js 22+",
    "license": "https://www.apache.org/licenses/LICENSE-2.0",
    "description": "Zero-code-first offline courthouse and mock-trial workbench, 50 jury consulting playbooks, 10 privileged templates, and 34-rule ethics, privilege, and Batson/CCP 231.7 compliance scanner.",
    "url": "https://smithdak.github.io/modern-jury-guidance/"
  }
  </script>
  <style>
    :root {
      --bg-canvas: #f8f6f2;
      --bg-surface: #ffffff;
      --bg-subtle: #f1ede6;
      --border-hairline: #dcd5c9;
      --border-strong: #b8ae9e;
      --ink-primary: #161a22;
      --ink-secondary: #4a5260;
      --accent-navy: #1e3a5f;
      --accent-navy-hover: #162c49;
      --accent-navy-ink: #ffffff;
      --accent-brass: #9a6700;
      --keep-ink: #0f5132;
      --keep-bg: #e6f4ec;
      --caution-ink: #9a6700;
      --caution-bg: #fdf4e0;
      --strike-ink: #991b1b;
      --strike-bg: #fceaea;
      --info-ink: #1e3a5f;
      --info-bg: #eaf0f8;
      --radius-sm: 6px;
      --radius-md: 10px;
      --radius-lg: 14px;
      --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      --font-mono: ui-monospace, "Cascadia Code", "SF Mono", Consolas, Menlo, monospace;
      --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
    }

    html[data-theme="dark"] {
      --bg-canvas: #0f1116;
      --bg-surface: #171b24;
      --bg-subtle: #1f2532;
      --border-hairline: #2b3344;
      --border-strong: #414d66;
      --ink-primary: #f2f0eb;
      --ink-secondary: #a6b0c3;
      --accent-navy: #7aa2d4;
      --accent-navy-hover: #96b9e6;
      --accent-navy-ink: #0f1116;
      --accent-brass: #e5b567;
      --keep-ink: #7ee0a8;
      --keep-bg: #102d1e;
      --caution-ink: #f0c46c;
      --caution-bg: #31250b;
      --strike-ink: #f59b9b;
      --strike-bg: #361414;
      --info-ink: #9cc0ec;
      --info-bg: #14243b;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
      max-width: 100%;
      background-color: var(--bg-canvas);
      color: var(--ink-primary);
      font-family: var(--font-sans);
      font-size: 15px;
      line-height: 1.55;
      -webkit-font-smoothing: antialiased;
    }

    .tabular {
      font-variant-numeric: tabular-nums;
    }

    .mono {
      font-family: var(--font-mono);
    }

    /* Top Header & Single-Row Navigation */
    .site-header {
      position: sticky;
      top: 0;
      z-index: 40;
      background-color: var(--bg-surface);
      border-bottom: 1px solid var(--border-hairline);
    }

    .header-inner {
      max-width: 1240px;
      margin: 0 auto;
      padding: 10px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      flex-shrink: 0;
    }

    .brand-title {
      font-size: 16px;
      font-weight: 700;
      color: var(--ink-primary);
      letter-spacing: -0.01em;
      white-space: nowrap;
    }

    .privacy-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      background-color: var(--keep-bg);
      color: var(--keep-ink);
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }

    .nav-strip {
      display: flex;
      align-items: center;
      gap: 4px;
      overflow-x: auto;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
      min-width: 0;
    }
    .nav-strip::-webkit-scrollbar { display: none; }

    .nav-tab {
      appearance: none;
      border: 1px solid transparent;
      background-color: transparent;
      color: var(--ink-secondary);
      font-family: var(--font-sans);
      font-size: 14px;
      font-weight: 600;
      padding: 8px 14px;
      min-height: 44px;
      border-radius: var(--radius-sm);
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      transition: background-color 180ms var(--ease-out), color 180ms var(--ease-out), border-color 180ms var(--ease-out);
    }

    .nav-tab:hover {
      background-color: var(--bg-subtle);
      color: var(--ink-primary);
    }

    .nav-tab[aria-selected="true"] {
      background-color: var(--accent-navy);
      color: var(--accent-navy-ink);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .icon-btn {
      appearance: none;
      border: 1px solid var(--border-hairline);
      background-color: var(--bg-surface);
      color: var(--ink-primary);
      border-radius: var(--radius-sm);
      min-width: 44px;
      min-height: 44px;
      padding: 0 10px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 180ms var(--ease-out), border-color 180ms var(--ease-out);
    }

    .icon-btn:hover {
      background-color: var(--bg-subtle);
      border-color: var(--border-strong);
    }

    button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible, a:focus-visible {
      outline: 2px solid var(--accent-navy);
      outline-offset: 2px;
    }

    /* Main Container */
    .main-shell {
      max-width: 1240px;
      margin: 0 auto;
      padding: 20px 20px 56px;
    }

    .panel-hidden {
      display: none !important;
    }

    /* Subtabs for Courthouse Workbench */
    .subtab-strip {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      border-bottom: 1px solid var(--border-hairline);
      padding-bottom: 10px;
      margin-bottom: 20px;
    }
    .subtab-strip::-webkit-scrollbar { display: none; }

    .subtab-btn {
      appearance: none;
      border: 1px solid var(--border-hairline);
      background-color: var(--bg-surface);
      color: var(--ink-secondary);
      font-family: var(--font-sans);
      font-size: 13.5px;
      font-weight: 600;
      padding: 8px 14px;
      min-height: 44px;
      border-radius: var(--radius-sm);
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
      transition: background-color 180ms var(--ease-out), border-color 180ms var(--ease-out), color 180ms var(--ease-out);
    }

    .subtab-btn:hover {
      border-color: var(--border-strong);
      color: var(--ink-primary);
    }

    .subtab-btn[aria-selected="true"] {
      background-color: var(--bg-subtle);
      border-color: var(--accent-navy);
      color: var(--accent-navy);
    }

    /* Flat Surface Sections (Zero Nested Cards) */
    .surface-section {
      background-color: var(--bg-surface);
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-lg);
      padding: 24px;
      margin-bottom: 20px;
    }

    .section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      padding-bottom: 16px;
      margin-bottom: 18px;
      border-bottom: 1px solid var(--border-hairline);
    }

    .section-head h1, .section-head h2 {
      margin: 0 0 4px 0;
      font-size: 21px;
      font-weight: 700;
      color: var(--ink-primary);
      letter-spacing: -0.015em;
    }

    .section-desc {
      margin: 0;
      color: var(--ink-secondary);
      font-size: 14px;
      max-width: 68ch;
    }

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    /* Buttons */
    .btn {
      appearance: none;
      border: 1px solid var(--border-strong);
      background-color: var(--bg-surface);
      color: var(--ink-primary);
      font-family: var(--font-sans);
      font-size: 13.5px;
      font-weight: 600;
      padding: 9px 14px;
      min-height: 44px;
      border-radius: var(--radius-sm);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      transition: background-color 160ms var(--ease-out), border-color 160ms var(--ease-out), color 160ms var(--ease-out), transform 160ms var(--ease-out);
    }

    .btn:hover {
      background-color: var(--bg-subtle);
    }

    .btn:active {
      transform: scale(0.985);
    }

    .btn-primary {
      background-color: var(--accent-navy);
      border-color: var(--accent-navy);
      color: var(--accent-navy-ink);
    }

    .btn-primary:hover {
      background-color: var(--accent-navy-hover);
      border-color: var(--accent-navy-hover);
    }

    .btn-small {
      min-height: 36px;
      padding: 6px 10px;
      font-size: 12.5px;
    }

    /* Inputs & Drop Zones */
    .field-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 12px;
      margin-bottom: 16px;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 5px;
      min-width: 0;
    }

    .field label {
      font-size: 12.5px;
      font-weight: 600;
      color: var(--ink-secondary);
    }

    input[type="text"], input[type="number"], input[type="search"], select, textarea {
      width: 100%;
      max-width: 100%;
      min-height: 44px;
      padding: 10px 12px;
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-sm);
      background-color: var(--bg-canvas);
      color: var(--ink-primary);
      font-family: var(--font-sans);
      font-size: 14px;
      transition: border-color 160ms var(--ease-out), background-color 160ms var(--ease-out);
    }

    textarea {
      min-height: 170px;
      resize: vertical;
      line-height: 1.5;
    }

    textarea.code-area {
      font-family: var(--font-mono);
      font-size: 13px;
    }

    .drop-zone {
      border: 1.5px dashed var(--border-strong);
      border-radius: var(--radius-md);
      background-color: var(--bg-subtle);
      padding: 14px 16px;
      margin-bottom: 14px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      transition: border-color 160ms var(--ease-out), background-color 160ms var(--ease-out);
    }

    .drop-zone.drag-over {
      border-color: var(--accent-navy);
      background-color: var(--info-bg);
    }

    .file-input-hidden {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
    }

    /* Two-Column Workbench Split */
    .split-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 20px;
    }

    .well {
      background-color: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-md);
      padding: 16px;
      min-width: 0;
    }

    /* KPI Metric Strip */
    .metric-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 12px;
      margin: 16px 0;
    }

    .metric-cell {
      background-color: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-md);
      padding: 12px 14px;
      min-width: 0;
    }

    .metric-label {
      font-size: 12px;
      font-weight: 600;
      color: var(--ink-secondary);
      margin-bottom: 4px;
    }

    .metric-value {
      font-size: 22px;
      font-weight: 700;
      color: var(--ink-primary);
      font-variant-numeric: tabular-nums;
      overflow-wrap: anywhere;
    }

    .metric-note {
      font-size: 12px;
      color: var(--ink-secondary);
      margin-top: 2px;
    }

    /* Banners (Full Border, Zero One-Sided Accent Bars on Rounded Boxes) */
    .notice-box {
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-md);
      padding: 12px 14px;
      margin: 14px 0;
      font-size: 13.5px;
      line-height: 1.5;
    }
    .notice-keep {
      background-color: var(--keep-bg);
      border-color: var(--keep-ink);
      color: var(--keep-ink);
    }
    .notice-caution {
      background-color: var(--caution-bg);
      border-color: var(--caution-ink);
      color: var(--caution-ink);
    }
    .notice-strike {
      background-color: var(--strike-bg);
      border-color: var(--strike-ink);
      color: var(--strike-ink);
    }
    .notice-info {
      background-color: var(--info-bg);
      border-color: var(--info-ink);
      color: var(--info-ink);
    }

    /* Semantic Pills */
    .pill {
      display: inline-flex;
      align-items: center;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .pill-keep { background-color: var(--keep-bg); color: var(--keep-ink); }
    .pill-caution { background-color: var(--caution-bg); color: var(--caution-ink); }
    .pill-strike { background-color: var(--strike-bg); color: var(--strike-ink); }
    .pill-info { background-color: var(--info-bg); color: var(--info-ink); }

    /* Tables & Mobile Card-Table Stacking */
    .data-table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0;
      font-size: 13.5px;
    }

    .data-table th {
      text-align: left;
      padding: 10px 10px;
      background-color: var(--bg-subtle);
      color: var(--ink-secondary);
      font-size: 12px;
      font-weight: 700;
      border-bottom: 1px solid var(--border-strong);
    }

    .data-table td {
      padding: 10px 10px;
      border-bottom: 1px solid var(--border-hairline);
      vertical-align: top;
      overflow-wrap: anywhere;
    }

    /* Seating Grid for Live Voir Dire */
    .seat-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 10px;
      margin: 12px 0 18px;
    }

    .seat-tile {
      background-color: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-md);
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }

    .seat-tile-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .seat-num {
      font-weight: 700;
      font-size: 14px;
      font-variant-numeric: tabular-nums;
      color: var(--accent-navy);
    }

    .seat-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-top: 4px;
    }

    /* Playbooks Layout */
    .playbooks-layout {
      display: grid;
      grid-template-columns: 310px minmax(0, 1fr);
      gap: 20px;
      align-items: start;
    }

    .playbook-list {
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-md);
      background-color: var(--bg-surface);
      max-height: 70vh;
      overflow-y: auto;
    }

    .playbook-item {
      width: 100%;
      text-align: left;
      appearance: none;
      border: none;
      border-bottom: 1px solid var(--border-hairline);
      background-color: transparent;
      padding: 12px 14px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 4px;
      color: var(--ink-primary);
      transition: background-color 150ms var(--ease-out);
    }

    .playbook-item:hover {
      background-color: var(--bg-subtle);
    }

    .playbook-item[aria-current="true"] {
      background-color: var(--info-bg);
    }

    .playbook-reader-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 210px;
      gap: 20px;
      align-items: start;
    }

    .prose {
      max-width: 68ch;
      overflow-wrap: anywhere;
    }

    .prose h1 { font-size: 24px; margin: 0 0 12px; color: var(--ink-primary); }
    .prose h2 { font-size: 17px; margin: 22px 0 8px; padding-bottom: 6px; border-bottom: 1px solid var(--border-hairline); color: var(--accent-navy); scroll-margin-top: 84px; }
    .prose h3 { font-size: 15px; margin: 16px 0 6px; color: var(--ink-primary); scroll-margin-top: 84px; }
    .prose p { margin: 0 0 10px; }
    .prose ul, .prose ol { margin: 0 0 12px; padding-left: 20px; }
    .prose li { margin-bottom: 5px; }
    .prose blockquote {
      margin: 12px 0;
      padding: 10px 14px;
      background-color: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-sm);
    }
    .prose code {
      font-family: var(--font-mono);
      font-size: 13px;
      background-color: var(--bg-subtle);
      padding: 1px 5px;
      border-radius: 4px;
    }

    .ref-link {
      appearance: none;
      border: none;
      background: transparent;
      color: var(--accent-navy);
      text-decoration: underline;
      font-weight: 600;
      font-family: inherit;
      font-size: inherit;
      padding: 0;
      cursor: pointer;
    }

    .toc-aside {
      position: sticky;
      top: 76px;
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-md);
      background-color: var(--bg-subtle);
      padding: 12px;
      font-size: 12.5px;
    }

    .toc-aside h3 {
      margin: 0 0 8px;
      font-size: 12px;
      color: var(--ink-secondary);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    .toc-link {
      display: block;
      color: var(--ink-secondary);
      text-decoration: none;
      padding: 4px 0;
      line-height: 1.35;
    }
    .toc-link:hover { color: var(--accent-navy); }
    .toc-link-h3 { padding-left: 10px; font-size: 12px; }

    /* Divider */
    .hairline {
      border: none;
      border-top: 1px solid var(--border-hairline);
      margin: 18px 0;
    }

    .site-footer {
      max-width: 1240px;
      margin: 0 auto;
      padding: 16px 20px 36px;
      border-top: 1px solid var(--border-hairline);
      color: var(--ink-secondary);
      font-size: 13px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 10px;
    }

    .toast {
      position: fixed;
      bottom: 20px;
      right: 20px;
      background-color: var(--accent-navy);
      color: var(--accent-navy-ink);
      padding: 10px 16px;
      border-radius: var(--radius-md);
      font-size: 13.5px;
      font-weight: 600;
      opacity: 0;
      pointer-events: none;
      transform: translateY(8px);
      transition: opacity 180ms var(--ease-out), transform 180ms var(--ease-out);
      z-index: 60;
    }

    .toast.show {
      opacity: 1;
      transform: translateY(0);
    }

    /* Responsive Mobile First <= 960px and <= 768px */
    @media (max-width: 960px) {
      .playbooks-layout {
        grid-template-columns: minmax(0, 1fr);
      }
      .playbook-reader-grid {
        grid-template-columns: minmax(0, 1fr);
      }
      .toc-aside {
        display: none;
      }
      .split-grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    @media (max-width: 768px) {
      .header-inner {
        padding: 8px 12px;
        flex-wrap: wrap;
        gap: 8px;
      }
      .privacy-pill {
        display: none;
      }
      .nav-strip {
        order: 3;
        width: 100%;
        padding-top: 4px;
        border-top: 1px solid var(--border-hairline);
      }
      .main-shell {
        padding: 14px 12px 44px;
      }
      .surface-section {
        padding: 16px;
      }
      .btn-small {
        min-height: 44px;
        padding: 8px 12px;
      }
      input[type="text"], input[type="number"], input[type="search"], select, textarea {
        font-size: 16px;
      }
      /* Stacked Card-Tables on Mobile for Zero Horizontal Overflow */
      .data-table thead {
        display: none;
      }
      .data-table, .data-table tbody, .data-table tr, .data-table td {
        display: block;
        width: 100%;
      }
      .data-table tr {
        border: 1px solid var(--border-hairline);
        border-radius: var(--radius-sm);
        padding: 8px 10px;
        margin-bottom: 10px;
        background-color: var(--bg-canvas);
      }
      .data-table td {
        border-bottom: none;
        padding: 4px 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .data-table td[data-label]::before {
        content: attr(data-label);
        font-size: 11px;
        font-weight: 700;
        color: var(--ink-secondary);
        text-transform: uppercase;
        letter-spacing: 0.03em;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
      }
    }

    @media print {
      .site-header, .subtab-strip, .toolbar, .drop-zone, .playbook-list, .toc-aside, .toast, .site-footer {
        display: none !important;
      }
      body, .surface-section {
        background: #ffffff !important;
        color: #000000 !important;
        border: none !important;
        padding: 0 !important;
      }
      .playbooks-layout, .playbook-reader-grid, .split-grid {
        display: block !important;
      }
    }
  </style>
</head>
<body>
  <header class="site-header">
    <div class="header-inner">
      <div class="brand">
        <svg width="30" height="30" viewBox="0 0 128 128" aria-hidden="true">
          <rect x="6" y="6" width="116" height="116" rx="22" fill="#1e3a5f"></rect>
          <rect x="14" y="14" width="100" height="100" rx="16" fill="none" stroke="#e5b567" stroke-width="3"></rect>
          <line x1="64" y1="30" x2="64" y2="92" stroke="#f8f6f2" stroke-width="5" stroke-linecap="round"></line>
          <line x1="44" y1="92" x2="84" y2="92" stroke="#e5b567" stroke-width="5" stroke-linecap="round"></line>
          <line x1="34" y1="44" x2="94" y2="44" stroke="#f8f6f2" stroke-width="4" stroke-linecap="round"></line>
          <path d="M26 66 Q38 78 50 66 Z" fill="#e5b567"></path>
          <path d="M78 66 Q90 78 102 66 Z" fill="#e5b567"></path>
        </svg>
        <span class="brand-title">Modern Jury Guidance</span>
        <span class="privacy-pill" title="Everything runs strictly in local browser memory with zero network uploads.">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          100% Local Offline RAM
        </span>
      </div>

      <nav class="nav-strip" role="tablist" aria-label="Primary Workspace Modes">
        <button class="nav-tab" role="tab" id="tab-workbench" aria-selected="true" data-mode="workbench">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect></svg>
          Courthouse Workbench
        </button>
        <button class="nav-tab" role="tab" id="tab-playbooks" aria-selected="false" data-mode="playbooks">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
          50 Playbooks
        </button>
        <button class="nav-tab" role="tab" id="tab-ethics" aria-selected="false" data-mode="ethics">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v18"></path><path d="M5 7h14"></path><path d="M3 14l2-7 2 7a2 2 0 0 1-4 0z"></path><path d="M17 14l2-7 2 7a2 2 0 0 1-4 0z"></path></svg>
          Ethics &amp; Statutes
        </button>
        <button class="nav-tab" role="tab" id="tab-rules" aria-selected="false" data-mode="rules">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>
          34 Readiness Rules
        </button>
      </nav>

      <div class="header-actions">
        <button class="icon-btn" id="theme-toggle" type="button" aria-label="Toggle Light or Dark Courtroom Theme">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line></svg>
          <span id="theme-label">Dark</span>
        </button>
      </div>
    </div>
  </header>

  <main class="main-shell">
    <!-- ==================== MODE 1: COURTHOUSE WORKBENCH ==================== -->
    <section id="mode-workbench" role="tabpanel" aria-labelledby="tab-workbench">
      <div class="subtab-strip" role="tablist" aria-label="Courthouse Workbench Tools">
        <button class="subtab-btn" role="tab" aria-selected="true" data-subtab="redact">Scrub Before AI</button>
        <button class="subtab-btn" role="tab" aria-selected="false" data-subtab="mock">Mock Trial Analyzer</button>
        <button class="subtab-btn" role="tab" aria-selected="false" data-subtab="voirdire">Live Voir Dire Strike Grid</button>
        <button class="subtab-btn" role="tab" aria-selected="false" data-subtab="sjq">SJQ &amp; Survey Linter</button>
        <button class="subtab-btn" role="tab" aria-selected="false" data-subtab="scaffold">Work-Product Builder</button>
      </div>

      <!-- SUBTAB 1: SCRUB BEFORE AI -->
      <div id="subtab-redact" class="surface-section">
        <div class="section-head">
          <div>
            <h1>Scrub Juror PII &amp; Privilege Before AI</h1>
            <p class="section-desc">Mask juror names, SSNs, DOBs, home addresses, phone numbers, emails, social handles, and docket numbers offline inside your browser before pasting into Claude, ChatGPT, or Copilot (ABA Formal Opinion 512).</p>
          </div>
          <div class="toolbar">
            <button class="btn" id="btn-redact-demo" type="button">Load Synthetic Example</button>
            <button class="btn btn-primary" id="btn-redact-run" type="button">Scrub Juror PII &amp; Privilege Before AI</button>
          </div>
        </div>

        <div class="drop-zone" id="redact-drop">
          <span>Drag and drop a text, Markdown, or spreadsheet file here — or paste notes below. Nothing ever leaves this device.</span>
          <label class="btn btn-small" for="redact-file-input">Choose Local File</label>
          <input class="file-input-hidden" id="redact-file-input" type="file" accept=".txt,.md,.csv">
        </div>

        <div class="split-grid">
          <div class="field">
            <label for="redact-input">Raw Notes, Questionnaire, or Deliberation Excerpt</label>
            <textarea id="redact-input" placeholder="Paste juror notes, vetting text, or mock-trial transcript excerpt here..."></textarea>
          </div>
          <div class="field">
            <label for="redact-output">Redacted AI-Safe Output</label>
            <textarea id="redact-output" class="code-area" readonly placeholder="Click 'Scrub Juror PII &amp; Privilege Before AI' to generate ABA 512 safe output..."></textarea>
            <div class="toolbar" style="margin-top:8px;">
              <button class="btn btn-primary" id="btn-redact-copy" type="button">Copy Scrubbed Text for AI</button>
              <button class="btn" id="btn-redact-clear" type="button">Clear</button>
            </div>
          </div>
        </div>

        <div id="redact-metrics" class="metric-row" aria-live="polite"></div>
      </div>

      <!-- SUBTAB 2: MOCK TRIAL ANALYZER -->
      <div id="subtab-mock" class="surface-section panel-hidden">
        <div class="section-head">
          <div>
            <h1>Mock Trial &amp; Focus Group Analyzer</h1>
            <p class="section-desc">Drop an Excel or Qualtrics CSV spreadsheet to calculate Plaintiff vs. Defense splits, outlier-safe damages (Mean, Median, IQR, 10%-Trimmed Mean), attitudinal predictors, and a copy-ready Research Brief.</p>
          </div>
          <div class="toolbar">
            <button class="btn btn-primary" id="btn-mock-demo" type="button">Load 36-Juror Synthetic Mock Trial</button>
            <button class="btn" id="btn-mock-template" type="button">Download Blank Excel CSV Template</button>
          </div>
        </div>

        <div class="drop-zone" id="mock-drop">
          <span>Drop your Qualtrics or Excel mock-trial CSV here (processed 100% offline in local RAM).</span>
          <label class="btn btn-small" for="mock-file-input">Upload Mock Trial CSV</label>
          <input class="file-input-hidden" id="mock-file-input" type="file" accept=".csv,.txt">
        </div>

        <div id="mock-results" aria-live="polite"></div>
      </div>

      <!-- SUBTAB 3: LIVE VOIR DIRE STRIKE GRID -->
      <div id="subtab-voirdire" class="surface-section panel-hidden">
        <div class="section-head">
          <div>
            <h1>Live Voir Dire Strike Grid &amp; Next-In-Box Simulator</h1>
            <p class="section-desc">Track your Active Jury Box, Alternates, remaining peremptories, instant Next Juror Entering Box projections, and real-time Batson / California CCP § 231.7 / Washington GR 37 / ABA 517 strike-reason checks.</p>
          </div>
          <div class="toolbar">
            <button class="btn btn-primary" id="btn-vd-demo" type="button">Load 42-Juror Synthetic Venire</button>
            <button class="btn" id="btn-vd-template" type="button">Download Blank Venire CSV Template</button>
          </div>
        </div>

        <div class="drop-zone" id="vd-drop">
          <span>Drop a court venire CSV here (or click Load 42-Juror Synthetic Venire to test courtroom strike math immediately).</span>
          <label class="btn btn-small" for="vd-file-input">Upload Venire CSV</label>
          <input class="file-input-hidden" id="vd-file-input" type="file" accept=".csv,.txt">
        </div>

        <div class="field-grid">
          <div class="field">
            <label for="vd-box-size">Jury Box Size</label>
            <input id="vd-box-size" type="number" min="4" max="16" value="12">
          </div>
          <div class="field">
            <label for="vd-alternates">Alternates</label>
            <input id="vd-alternates" type="number" min="0" max="6" value="2">
          </div>
          <div class="field">
            <label for="vd-p-strikes">Plaintiff Peremptory Strikes</label>
            <input id="vd-p-strikes" type="number" min="0" max="20" value="4">
          </div>
          <div class="field">
            <label for="vd-d-strikes">Defense Peremptory Strikes</label>
            <input id="vd-d-strikes" type="number" min="0" max="20" value="4">
          </div>
        </div>

        <div class="well" style="margin-bottom:16px;">
          <div class="field">
            <label for="vd-strike-check-input">Check Strike Reasons (Batson / CA CCP § 231.7 / WA GR 37 / ABA 517) Before Counsel Stands Up</label>
            <input id="vd-strike-check-input" type="text" placeholder="Type proposed peremptory rationale (e.g., SJQ Q5 verbatim quote and specific case nexus) to verify compliance...">
          </div>
          <div id="vd-strike-check-result" aria-live="polite"></div>
        </div>

        <div id="vd-board-output" aria-live="polite"></div>
      </div>

      <!-- SUBTAB 4: SJQ & SURVEY LINTER -->
      <div id="subtab-sjq" class="surface-section panel-hidden">
        <div class="section-head">
          <div>
            <h1>SJQ, Oral Voir Dire &amp; Survey Instrument Linter</h1>
            <p class="section-desc">Flag leading/loaded wording, double-barreled questions, judicial-strike privacy traps, missing cause-challenge probes, reading grade level, and estimated juror completion minutes.</p>
          </div>
          <div class="toolbar">
            <button class="btn" id="btn-sjq-demo" type="button">Load Synthetic SJQ Demo</button>
            <button class="btn btn-primary" id="btn-sjq-run" type="button">Audit Questionnaire</button>
          </div>
        </div>

        <div class="field">
          <label for="sjq-input">Draft Supplemental Juror Questionnaire or Voir Dire Outline</label>
          <textarea id="sjq-input" placeholder="Paste numbered draft questionnaire items here..."></textarea>
        </div>

        <div id="sjq-results" aria-live="polite"></div>
      </div>

      <!-- SUBTAB 5: WORK-PRODUCT BUILDER -->
      <div id="subtab-scaffold" class="surface-section panel-hidden">
        <div class="section-head">
          <div>
            <h1>Privileged Work-Product Deliverable Builder</h1>
            <p class="section-desc">Generate any of 10 ready-to-use consulting deliverables pre-stamped PRIVILEGED &amp; CONFIDENTIAL — ATTORNEY WORK PRODUCT, preview formatted text, copy for AI, or download directly for Microsoft Word (.doc).</p>
          </div>
          <div class="toolbar">
            <button class="btn btn-primary" id="btn-scaffold-doc" type="button">Download Word Draft (.doc)</button>
            <button class="btn" id="btn-scaffold-copy" type="button">Copy Draft for AI</button>
          </div>
        </div>

        <div class="field-grid">
          <div class="field">
            <label for="sc-template">Select Work-Product Template (10)</label>
            <select id="sc-template"></select>
          </div>
          <div class="field">
            <label for="sc-matter">Blinded Matter Code</label>
            <input id="sc-matter" type="text" value="MATTER-2026-001">
          </div>
          <div class="field">
            <label for="sc-jurisdiction">Court / Jurisdiction</label>
            <input id="sc-jurisdiction" type="text" value="Superior Court — Civil Trial Division">
          </div>
          <div class="field">
            <label for="sc-casetype">Case Type</label>
            <input id="sc-casetype" type="text" value="Product Liability &amp; Commercial Dispute">
          </div>
        </div>

        <div class="toolbar" style="margin-bottom:12px;">
          <button class="btn btn-small btn-primary" id="btn-sc-preview" type="button" aria-pressed="true">Formatted Document Preview</button>
          <button class="btn btn-small" id="btn-sc-raw" type="button" aria-pressed="false">Plain Text / Markdown View</button>
        </div>

        <div id="sc-preview-pane" class="well prose"></div>
        <textarea id="sc-raw-pane" class="code-area panel-hidden" readonly></textarea>
      </div>
    </section>

    <!-- ==================== MODE 2: 50 PLAYBOOKS ==================== -->
    <section id="mode-playbooks" class="panel-hidden" role="tabpanel" aria-labelledby="tab-playbooks">
      <div class="surface-section">
        <div class="section-head">
          <div>
            <h1>50 Jury Consulting Playbooks</h1>
            <p class="section-desc">Peer-grade operational playbooks spanning ethics, Kovel privilege, mock trials, small-N analytics, venue surveys, SJQ craft, ABA 466 passive vetting, Batson / CCP § 231.7 compliance, witness prep, and post-trial interviews.</p>
          </div>
          <div class="toolbar">
            <button class="btn btn-primary" id="btn-guide-copy" type="button">Copy Playbook for AI</button>
            <button class="btn" id="btn-guide-print" type="button">Print Trial Binder Copy</button>
          </div>
        </div>

        <div class="field-grid">
          <div class="field">
            <label for="pb-search">Search Playbooks in Plain English</label>
            <input id="pb-search" type="search" placeholder="Search CCP 231.7, mock trial damages, ABA 466, witness prep...">
          </div>
          <div class="field">
            <label for="pb-category">Filter by Category (11)</label>
            <select id="pb-category"><option value="">All Categories (50 Playbooks)</option></select>
          </div>
          <div class="field">
            <label for="pb-phase">Filter by Case Phase</label>
            <select id="pb-phase">
              <option value="">All Case Phases</option>
              <option value="intake">Case Intake &amp; Privilege</option>
              <option value="pretrial-research">Pre-Trial Jury Research</option>
              <option value="voir-dire">SJQ, Vetting &amp; Voir Dire</option>
              <option value="witness-prep">Witness Preparation</option>
              <option value="trial">Trial Monitoring &amp; Themes</option>
              <option value="post-trial">Post-Trial Interviews</option>
            </select>
          </div>
        </div>

        <div class="playbooks-layout">
          <div id="pb-list" class="playbook-list" aria-label="Playbook Directory"></div>
          <div class="playbook-reader-grid">
            <article id="pb-article" class="prose"></article>
            <aside id="pb-toc" class="toc-aside" aria-label="On This Page"></aside>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== MODE 3: ETHICS & STATUTES ==================== -->
    <section id="mode-ethics" class="panel-hidden" role="tabpanel" aria-labelledby="tab-ethics">
      <div class="surface-section">
        <div class="section-head">
          <div>
            <h1>2026 Ethics, Privilege &amp; Jury Selection Authorities</h1>
            <p class="section-desc">Quick-reference legal and professional standards for trial consulting practice: ASTC Code, ABA Formal Opinions 466, 512, and 517, FRCP 26 / Kovel, California CCP § 231.7 (expanded to civil trials Jan 1, 2026), Washington GR 37, and Arizona cause-only selection.</p>
          </div>
        </div>
        <div id="ethics-authorities-container"></div>
        <hr class="hairline">
        <h2 style="margin:0 0 8px;font-size:19px;">Presumptively Invalid Strike-Reason Lookup (CA CCP § 231.7 &amp; WA GR 37)</h2>
        <div class="field" style="max-width:460px;margin-bottom:12px;">
          <label for="ccp-lookup-input">Filter Presumptively Invalid Categories</label>
          <input id="ccp-lookup-input" type="search" placeholder="Filter by keyword (e.g., police, accent, neighborhood, eye contact)...">
        </div>
        <div id="ccp-lookup-container"></div>
      </div>
    </section>

    <!-- ==================== MODE 4: 34 READINESS RULES ==================== -->
    <section id="mode-rules" class="panel-hidden" role="tabpanel" aria-labelledby="tab-rules">
      <div class="surface-section">
        <div class="section-head">
          <div>
            <h1>Live Trial Ethics &amp; Work-Product Readiness Auditor</h1>
            <p class="section-desc">Paste any memo, strike sheet, SJQ, or mock-trial summary below to run all 34 deterministic ethics, privilege, bias-compliance, and methodology checks locally in your browser.</p>
          </div>
          <div class="toolbar">
            <button class="btn" id="btn-audit-demo" type="button">Load Synthetic Compliance Demo</button>
            <button class="btn btn-primary" id="btn-audit-run" type="button">Run 34-Rule Readiness Audit</button>
          </div>
        </div>

        <div class="field">
          <label for="audit-text-input">Paste Work-Product Draft to Audit Offline</label>
          <textarea id="audit-text-input" placeholder="Paste any consulting memo, strike notes, SJQ draft, or research brief here..."></textarea>
        </div>
        <div id="audit-live-result" aria-live="polite"></div>

        <hr class="hairline">
        <div class="section-head" style="border-bottom:none;margin-bottom:8px;padding-bottom:0;">
          <div>
            <h2>34-Rule Compliance Catalog</h2>
            <p class="section-desc">Filter every deterministic rule enforced in both the offline Courthouse Workbench and command-line scanner.</p>
          </div>
          <div class="field" style="min-width:240px;">
            <label for="rules-cat-filter">Filter by Compliance Category</label>
            <select id="rules-cat-filter">
              <option value="">All 34 Rules</option>
              <option value="privilege-confidentiality">Privilege &amp; Confidentiality (7)</option>
              <option value="batson-bias-compliance">Batson / CCP § 231.7 / ABA 517 (8)</option>
              <option value="social-media-ex-parte">Social Media &amp; Ex Parte (6)</option>
              <option value="research-methodology">Research Methodology (7)</option>
              <option value="deliverable-quality-scope">Deliverable Quality &amp; Scope (6)</option>
            </select>
          </div>
        </div>
        <div id="rules-catalog-container"></div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <span>Modern Jury Guidance (Apache-2.0) — 100% Open-Source Neutral &amp; Offline Local RAM.</span>
    <span>Informational trial-consulting methodology &amp; ethics tooling for counsel-supervised practice. Not legal advice.</span>
  </footer>

  <div id="toast" class="toast" role="status" aria-live="polite"></div>

  <script src="./data.js"></script>
  <script src="./engines.js"></script>
  <script>
${renderDocsClientScript()}
  </script>
</body>
</html>
`;
}
