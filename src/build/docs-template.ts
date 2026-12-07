import { renderDocsClientScript } from "./docs-client-script.ts";

export function renderDocsHtml(): string {
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" id="theme-color-meta" content="#ffffff">
  <meta http-equiv="Content-Security-Policy" content="connect-src 'none'; font-src 'none'; object-src 'none'; media-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'none';">
  <meta name="referrer" content="no-referrer">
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
  <meta name="twitter:description" content="Runs 100% offline on your own computer. Zero juror PII ever leaves this device.">
  <meta name="twitter:image" content="https://smithdak.github.io/modern-jury-guidance/assets/social-preview.svg">
  <script>
    (function () {
      var theme = "light";
      try {
        var saved = window.localStorage.getItem("mjg-theme");
        if (saved === "dark" || saved === "light") {
          theme = saved;
        } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
          theme = "dark";
        }
      } catch (_) {}
      document.documentElement.setAttribute("data-theme", theme);
      var meta = document.getElementById("theme-color-meta");
      if (meta) meta.setAttribute("content", theme === "dark" ? "#171b24" : "#ffffff");
    })();
  </script>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Modern Jury Guidance",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web Browser (Offline Local Device), Node.js 22+",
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
      --header-glass: rgba(255, 255, 255, 0.86);
      --border-hairline: #dcd5c9;
      --border-strong: #b8ae9e;
      --ink-primary: #161a22;
      --ink-secondary: #4a5260;
      --accent-navy: #1e3a5f;
      --accent-navy-hover: #162c49;
      --accent-navy-ink: #ffffff;
      --accent-brass: #855700;
      --keep-ink: #0f5132;
      --keep-bg: #e6f4ec;
      --caution-ink: #855700;
      --caution-bg: #fdf4e0;
      --strike-ink: #991b1b;
      --strike-bg: #fceaea;
      --info-ink: #1e3a5f;
      --info-bg: #eaf0f8;
      --scrim-bg: rgba(22, 26, 34, 0.42);
      --shadow-toast: 0 12px 28px rgba(22, 26, 34, 0.14), 0 2px 6px rgba(22, 26, 34, 0.08);
      --shadow-dialog: 0 24px 54px rgba(22, 26, 34, 0.24), 0 4px 14px rgba(22, 26, 34, 0.1);
      --radius-sm: 6px;
      --radius-md: 10px;
      --radius-lg: 14px;
      --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      --font-mono: ui-monospace, "Cascadia Code", "SF Mono", Consolas, Menlo, monospace;
      --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
      --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
      --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
    }

    html[data-theme="dark"] {
      --bg-canvas: #0f1116;
      --bg-surface: #171b24;
      --bg-subtle: #1f2532;
      --header-glass: rgba(23, 27, 36, 0.86);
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
      --scrim-bg: rgba(5, 7, 11, 0.62);
      --shadow-toast: 0 12px 28px rgba(0, 0, 0, 0.48), 0 2px 6px rgba(0, 0, 0, 0.3);
      --shadow-dialog: 0 24px 54px rgba(0, 0, 0, 0.6), 0 4px 14px rgba(0, 0, 0, 0.35);
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html {
      scrollbar-gutter: stable;
      -webkit-tap-highlight-color: transparent;
      -webkit-text-size-adjust: 100%;
      scrollbar-color: var(--border-strong) transparent;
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
      accent-color: var(--accent-navy);
      caret-color: var(--accent-navy);
    }

    ::selection {
      background-color: var(--info-bg);
      color: var(--ink-primary);
    }

    .tabular {
      font-variant-numeric: tabular-nums;
    }

    .mono {
      font-family: var(--font-mono);
    }

    button, a, [role="button"], [role="tab"], label.btn, input, select, textarea {
      touch-action: manipulation;
    }

    .btn, .nav-tab, .subtab-btn, .icon-btn, .brand-btn, .preset-chip, .seg-btn {
      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;
    }

    /* Top Header & Single-Row Translucent Navigation */
    .site-header {
      position: sticky;
      top: 0;
      z-index: 40;
      background-color: var(--header-glass);
      -webkit-backdrop-filter: blur(16px) saturate(160%);
      backdrop-filter: blur(16px) saturate(160%);
      border-bottom: 1px solid var(--border-hairline);
      padding-top: env(safe-area-inset-top, 0px);
    }

    .header-inner {
      max-width: 1240px;
      margin: 0 auto;
      padding: 10px max(20px, env(safe-area-inset-right, 0px)) 10px max(20px, env(safe-area-inset-left, 0px));
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      flex-shrink: 0;
    }

    .brand-btn {
      appearance: none;
      border: 1px solid transparent;
      background: transparent;
      color: inherit;
      font-family: inherit;
      padding: 4px 8px 4px 4px;
      margin: -4px 0;
      border-radius: var(--radius-sm);
      display: inline-flex;
      align-items: center;
      gap: 9px;
      cursor: pointer;
      min-width: 0;
      min-height: 44px;
      transition: transform 140ms var(--ease-out), background-color 160ms var(--ease-out);
    }

    .brand-btn:active {
      transform: scale(0.97);
    }

    .brand-btn svg {
      flex-shrink: 0;
    }

    .brand-title {
      font-size: 15.5px;
      font-weight: 700;
      color: var(--ink-primary);
      letter-spacing: -0.02em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .nav-wrap {
      position: relative;
      min-width: 0;
      flex: 1 1 auto;
      display: flex;
      justify-content: center;
    }

    .nav-strip {
      display: flex;
      align-items: center;
      gap: 4px;
      overflow-x: auto;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
      scroll-snap-type: x proximity;
      min-width: 0;
      max-width: 100%;
    }
    .nav-strip::-webkit-scrollbar { display: none; }

    .nav-strip[data-fade-right="true"] {
      -webkit-mask-image: linear-gradient(to right, #000 0%, #000 calc(100% - 14px), transparent 100%);
      mask-image: linear-gradient(to right, #000 0%, #000 calc(100% - 14px), transparent 100%);
    }

    .nav-strip[data-fade-left="true"][data-fade-right="true"] {
      -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 12px, #000 calc(100% - 14px), transparent 100%);
      mask-image: linear-gradient(to right, transparent 0%, #000 12px, #000 calc(100% - 14px), transparent 100%);
    }

    .nav-tab {
      appearance: none;
      border: 1px solid transparent;
      background-color: transparent;
      color: var(--ink-secondary);
      font-family: var(--font-sans);
      font-size: 13.5px;
      font-weight: 600;
      padding: 8px 11px;
      min-height: 44px;
      border-radius: var(--radius-sm);
      cursor: pointer;
      white-space: nowrap;
      flex-shrink: 0;
      scroll-snap-align: start;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: background-color 160ms var(--ease-out), color 160ms var(--ease-out), transform 140ms var(--ease-out);
    }

    .nav-tab svg {
      flex-shrink: 0;
    }

    .nav-tab:active {
      transform: scale(0.97);
    }

    .nav-tab[aria-selected="true"] {
      background-color: var(--accent-navy);
      color: var(--accent-navy-ink);
    }

    .nav-count {
      font-size: 11px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      padding: 1px 6px;
      border-radius: 999px;
      background-color: var(--bg-subtle);
      color: var(--ink-secondary);
      flex-shrink: 0;
    }

    .nav-tab[aria-selected="true"] .nav-count {
      background-color: rgba(255, 255, 255, 0.18);
      color: var(--accent-navy-ink);
    }

    html[data-theme="dark"] .nav-tab[aria-selected="true"] .nav-count {
      background-color: rgba(15, 17, 22, 0.22);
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
      padding: 0 11px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font-family: var(--font-sans);
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      flex-shrink: 0;
      transition: background-color 160ms var(--ease-out), border-color 160ms var(--ease-out), transform 140ms var(--ease-out);
    }

    .icon-btn svg {
      flex-shrink: 0;
    }

    .icon-btn:active {
      transform: scale(0.97);
    }

    .icon-swap {
      display: inline-grid;
      align-items: center;
      justify-items: center;
    }

    .icon-swap > svg {
      grid-area: 1 / 1;
      transition: opacity 150ms var(--ease-out), transform 150ms var(--ease-out);
    }

    .icon-swap > [data-hidden="true"] {
      opacity: 0;
      transform: scale(0.85);
      pointer-events: none;
    }

    .kbd-hint {
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 600;
      color: var(--ink-secondary);
      background-color: var(--bg-subtle);
      border: 1px solid var(--border-hairline);
      border-radius: 4px;
      padding: 1px 5px;
      white-space: nowrap;
    }

    /* Hover gating — prevents sticky hover on touch screens */
    @media (hover: hover) and (pointer: fine) {
      .brand-btn:hover {
        background-color: var(--bg-subtle);
      }
      .nav-tab:hover {
        background-color: var(--bg-subtle);
        color: var(--ink-primary);
      }
      .nav-tab[aria-selected="true"]:hover {
        background-color: var(--accent-navy-hover);
        color: var(--accent-navy-ink);
      }
      .icon-btn:hover {
        background-color: var(--bg-subtle);
        border-color: var(--border-strong);
      }
      .subtab-btn:hover {
        border-color: var(--border-strong);
        color: var(--ink-primary);
      }
      .btn:hover {
        background-color: var(--bg-subtle);
      }
      .btn-primary:hover {
        background-color: var(--accent-navy-hover);
        border-color: var(--accent-navy-hover);
      }
      .btn-quiet:hover {
        background-color: var(--bg-subtle);
      }
      .playbook-item:hover {
        background-color: var(--bg-subtle);
      }
      .toc-link:hover {
        color: var(--accent-navy);
      }
      .task-launch-item:hover {
        border-color: var(--border-strong);
      }
      .phase-step:hover {
        background-color: var(--bg-subtle);
        border-color: var(--border-strong);
      }
      .preset-chip:hover {
        border-color: var(--accent-navy);
        color: var(--accent-navy);
      }
      .qj-item:hover {
        background-color: var(--bg-subtle);
      }
      .ref-link:hover {
        color: var(--accent-navy-hover);
      }
    }

    button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible, a:focus-visible {
      outline: 2px solid var(--accent-navy);
      outline-offset: 2px;
    }

    /* Main Container */
    .main-shell {
      max-width: 1240px;
      margin: 0 auto;
      padding: 24px max(20px, env(safe-area-inset-right, 0px)) 64px max(20px, env(safe-area-inset-left, 0px));
    }

    .panel-hidden {
      display: none !important;
    }

    /* ==================== OVERVIEW LANDING PAGE ==================== */
    .hero-surface {
      background-color: var(--bg-surface);
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-lg);
      padding: 30px;
      margin-bottom: 10px;
    }

    .hero-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
      gap: 28px;
      align-items: start;
    }

    .hero-copy {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .hero-copy-sub {
      display: flex;
      flex-direction: column;
      gap: 16px;
      min-width: 0;
    }

    .hero-title {
      margin: 0;
      font-size: clamp(1.9rem, 3.2vw, 2.65rem);
      font-weight: 750;
      line-height: 1.08;
      letter-spacing: -0.03em;
      color: var(--ink-primary);
      font-optical-sizing: auto;
      text-wrap: balance;
    }

    .hero-lead {
      margin: 0;
      font-size: 16px;
      line-height: 1.58;
      color: var(--ink-secondary);
      max-width: 54ch;
    }

    .hero-cta-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding-top: 2px;
    }

    .hero-trust-row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px 18px;
      padding-top: 12px;
      margin-top: 2px;
      border-top: 1px solid var(--border-hairline);
      color: var(--ink-secondary);
      font-size: 13px;
      font-weight: 500;
    }

    .trust-item {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .trust-item svg {
      color: var(--keep-ink);
      flex-shrink: 0;
    }

    /* Choreographed First-Load Entrance (1 entrance per container, < 300ms, H1 never hidden) */
    @keyframes heroSettle {
      from {
        opacity: 0;
        transform: translateY(6px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes stageSettle {
      from {
        opacity: 0;
        transform: translateY(8px) scale(0.985);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    #mode-overview:not([data-intro-done="true"]) .hero-anim-copy {
      animation: heroSettle 240ms var(--ease-out) both;
    }

    #mode-overview:not([data-intro-done="true"]) .hero-anim-stage {
      animation: stageSettle 280ms var(--ease-out) 80ms both;
    }

    /* Interactive Live Preview Stage (Borderless tonal well — zero nested card chrome) */
    .hero-stage {
      background-color: var(--bg-subtle);
      border-radius: var(--radius-md);
      padding: 18px;
      min-width: 0;
      min-height: 368px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
    }

    .stage-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .stage-title {
      font-size: 13.5px;
      font-weight: 700;
      color: var(--ink-primary);
    }

    /* Emil clip-path Dual-Layer Segmented Control */
    .seg-control {
      position: relative;
      display: inline-grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      background-color: var(--bg-canvas);
      border: 1px solid var(--border-hairline);
      border-radius: 9px;
      padding: 3px;
      max-width: 100%;
    }

    .seg-btn {
      appearance: none;
      border: none;
      background: transparent;
      color: var(--ink-secondary);
      font-family: var(--font-sans);
      font-size: 12.5px;
      font-weight: 600;
      padding: 7px 11px;
      min-height: 36px;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      border-radius: 7px;
      cursor: pointer;
      white-space: nowrap;
      text-align: center;
      transition: color 160ms var(--ease-out), transform 120ms var(--ease-out);
    }

    .seg-btn:active {
      transform: scale(0.97);
    }

    .seg-active-layer {
      position: absolute;
      inset: 3px;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      background-color: var(--accent-navy);
      border-radius: 7px;
      pointer-events: none;
      clip-path: inset(0 66.66% 0 0 round 6px);
      transition: clip-path 220ms var(--ease-in-out);
    }

    .seg-active-layer[data-no-anim="true"] {
      transition: none;
    }

    .seg-active-item {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12.5px;
      font-weight: 600;
      color: var(--accent-navy-ink);
      white-space: nowrap;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      padding: 7px 11px;
    }

    .stage-panel {
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-width: 0;
      flex: 1 1 auto;
    }

    .preset-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .preset-chip {
      appearance: none;
      border: 1px solid var(--border-strong);
      background-color: var(--bg-surface);
      color: var(--ink-primary);
      font-family: var(--font-sans);
      font-size: 12.5px;
      font-weight: 600;
      padding: 7px 11px;
      min-height: 38px;
      border-radius: 999px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: border-color 150ms var(--ease-out), background-color 150ms var(--ease-out), color 150ms var(--ease-out), transform 140ms var(--ease-out);
    }

    .preset-chip:active {
      transform: scale(0.97);
    }

    .preset-chip[aria-pressed="true"] {
      background-color: var(--accent-navy);
      border-color: var(--accent-navy);
      color: var(--accent-navy-ink);
    }

    .stage-quote {
      background-color: var(--bg-canvas);
      border-radius: var(--radius-sm);
      padding: 10px 12px;
      font-size: 13px;
      color: var(--ink-primary);
      overflow-wrap: anywhere;
    }

    .hero-strike-slot {
      min-height: 84px;
    }

    .stage-foot {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-top: auto;
      padding-top: 10px;
      border-top: 1px solid var(--border-hairline);
      font-size: 12.5px;
      color: var(--ink-secondary);
    }

    .split-bar {
      display: flex;
      height: 12px;
      border-radius: 999px;
      overflow: hidden;
      background-color: var(--bg-canvas);
      border: 1px solid var(--border-hairline);
    }

    .split-bar-p {
      background-color: var(--accent-navy);
      height: 100%;
    }

    .split-bar-d {
      background-color: var(--accent-brass);
      height: 100%;
    }

    .scrub-pair {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 10px;
    }

    .scrub-box {
      background-color: var(--bg-canvas);
      border-radius: var(--radius-sm);
      padding: 10px 12px;
      min-width: 0;
    }

    .scrub-box-label {
      font-size: 11.5px;
      font-weight: 700;
      color: var(--ink-secondary);
      margin-bottom: 4px;
    }

    .scrub-box-text {
      font-family: var(--font-mono);
      font-size: 12px;
      line-height: 1.45;
      color: var(--ink-primary);
      overflow-wrap: anywhere;
      margin: 0;
    }

    /* Overview Editorial Bands (Flat on canvas separated by hairlines — zero nested cards) */
    .overview-section {
      padding: 28px 0 4px;
      margin-top: 22px;
      border-top: 1px solid var(--border-hairline);
    }

    .overview-section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 18px;
    }

    .overview-section-head h2 {
      margin: 0 0 4px 0;
      font-size: 20px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--ink-primary);
    }

    .task-launcher-list {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
    }

    .task-launch-item {
      background-color: var(--bg-surface);
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-md);
      padding: 18px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 14px;
      min-width: 0;
      transition: border-color 160ms var(--ease-out);
    }

    .task-launch-item-wide {
      grid-column: 1 / -1;
    }

    .task-launch-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      min-width: 0;
    }

    .task-launch-title-wrap {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      min-width: 0;
    }

    .task-launch-title-wrap > div {
      min-width: 0;
    }

    .task-icon-badge {
      width: 34px;
      height: 34px;
      border-radius: 8px;
      background-color: var(--info-bg);
      color: var(--info-ink);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .task-launch-title {
      margin: 0;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: -0.015em;
      color: var(--ink-primary);
      overflow-wrap: anywhere;
    }

    .task-launch-desc {
      margin: 4px 0 0;
      font-size: 13.5px;
      color: var(--ink-secondary);
      max-width: 62ch;
      overflow-wrap: anywhere;
    }

    .task-launch-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    /* Section 3: 7-Phase Interactive Lifecycle Strip */
    .lifecycle-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 10px;
    }

    .phase-step {
      appearance: none;
      text-align: left;
      font-family: var(--font-sans);
      background-color: var(--bg-surface);
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-md);
      padding: 14px;
      min-height: 44px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 4px;
      color: var(--ink-primary);
      min-width: 0;
      transition: background-color 160ms var(--ease-out), border-color 160ms var(--ease-out), transform 140ms var(--ease-out);
    }

    .phase-step:active {
      transform: scale(0.98);
    }

    .phase-step-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .phase-num {
      font-family: var(--font-mono);
      font-size: 12px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--accent-navy);
    }

    .phase-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--ink-primary);
      overflow-wrap: anywhere;
    }

    .phase-note {
      font-size: 12.5px;
      color: var(--ink-secondary);
      line-height: 1.45;
      overflow-wrap: anywhere;
    }

    /* Section 4: Proof Strip & Reference Band */
    .proof-band {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
      margin-bottom: 18px;
    }

    .proof-band .metric-cell {
      background-color: var(--bg-surface);
      border: 1px solid var(--border-hairline);
    }

    .reference-split {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 14px;
    }

    .reference-well {
      background-color: var(--bg-surface);
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-md);
      padding: 18px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
      min-width: 0;
    }

    .reference-well h3 {
      margin: 0 0 4px;
      font-size: 16px;
      font-weight: 700;
      color: var(--ink-primary);
    }

    .reference-well p {
      margin: 0;
      font-size: 13.5px;
      color: var(--ink-secondary);
      max-width: 60ch;
    }

    /* Subtabs for Courthouse Workbench */
    .subtab-wrap {
      position: relative;
      margin-bottom: 20px;
    }

    .subtab-strip {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
      scroll-snap-type: x proximity;
      border-bottom: 1px solid var(--border-hairline);
      padding-bottom: 10px;
    }
    .subtab-strip::-webkit-scrollbar { display: none; }

    .subtab-strip[data-fade-right="true"] {
      -webkit-mask-image: linear-gradient(to right, #000 0%, #000 calc(100% - 14px), transparent 100%);
      mask-image: linear-gradient(to right, #000 0%, #000 calc(100% - 14px), transparent 100%);
    }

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
      scroll-snap-align: start;
      transition: background-color 160ms var(--ease-out), border-color 160ms var(--ease-out), color 160ms var(--ease-out), transform 140ms var(--ease-out);
    }

    .subtab-btn:active {
      transform: scale(0.97);
    }

    .subtab-btn[aria-selected="true"] {
      background-color: var(--bg-subtle);
      border-color: var(--accent-navy);
      color: var(--accent-navy);
    }

    /* Flat Surface Sections (Zero Nested Cards — inner tonal wells are borderless) */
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

    .section-head > div {
      min-width: 0;
    }

    .section-head h1, .section-head h2 {
      margin: 0 0 4px 0;
      font-size: 21px;
      font-weight: 700;
      color: var(--ink-primary);
      letter-spacing: -0.02em;
      overflow-wrap: anywhere;
    }

    .section-desc {
      margin: 0;
      color: var(--ink-secondary);
      font-size: 14px;
      max-width: 65ch;
      overflow-wrap: anywhere;
    }

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    /* Buttons + Zero-CLS GPU Label Stack */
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
      transition: background-color 160ms var(--ease-out), border-color 160ms var(--ease-out), transform 140ms var(--ease-out);
    }

    .btn svg {
      flex-shrink: 0;
    }

    .btn:active {
      transform: scale(0.97);
    }

    .btn-primary {
      background-color: var(--accent-navy);
      border-color: var(--accent-navy);
      color: var(--accent-navy-ink);
    }

    .btn-quiet {
      border-color: transparent;
      background-color: transparent;
      color: var(--accent-navy);
      padding: 9px 12px;
    }

    .btn-small {
      min-height: 36px;
      padding: 6px 10px;
      font-size: 12.5px;
    }

    .btn-label-stack {
      display: inline-grid;
      align-items: center;
      justify-items: center;
    }

    .btn-label-stack > * {
      grid-area: 1 / 1;
      opacity: 1;
      transform: scale(1);
      visibility: visible;
      transition: opacity 160ms var(--ease-out), transform 160ms var(--ease-out), visibility 0s linear 0s;
    }

    .btn-label-stack > [data-hidden="true"] {
      opacity: 0;
      transform: scale(0.96);
      visibility: hidden;
      pointer-events: none;
      transition: opacity 160ms var(--ease-out), transform 160ms var(--ease-out), visibility 0s linear 160ms;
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
      border-radius: var(--radius-md);
      padding: 12px 14px;
      min-width: 0;
    }

    .hero-stage .metric-cell {
      background-color: var(--bg-canvas);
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
      letter-spacing: -0.02em;
      overflow-wrap: anywhere;
    }

    .metric-note {
      font-size: 12px;
      color: var(--ink-secondary);
      margin-top: 2px;
      overflow-wrap: anywhere;
    }

    /* Banners (Full Border, Zero One-Sided Accent Bars on Rounded Boxes) */
    .notice-box {
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-md);
      padding: 12px 14px;
      margin: 14px 0;
      font-size: 13.5px;
      line-height: 1.5;
      overflow-wrap: anywhere;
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

    .strike-check-slot {
      min-height: 96px;
    }

    .empty-state {
      border-radius: var(--radius-md);
      background-color: var(--bg-subtle);
      padding: 20px;
      margin: 14px 0 0;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }

    .empty-state-copy {
      max-width: 60ch;
      min-width: 0;
    }

    .empty-state-copy strong {
      display: block;
      font-size: 14.5px;
      color: var(--ink-primary);
      margin-bottom: 3px;
    }

    .empty-state-copy span {
      font-size: 13.5px;
      color: var(--ink-secondary);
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
      max-width: 100%;
      white-space: normal;
      overflow-wrap: anywhere;
      line-height: 1.3;
      text-align: left;
      flex-shrink: 0;
    }
    .pill-keep { background-color: var(--keep-bg); color: var(--keep-ink); }
    .pill-caution { background-color: var(--caution-bg); color: var(--caution-ink); }
    .pill-strike { background-color: var(--strike-bg); color: var(--strike-ink); }
    .pill-info { background-color: var(--info-bg); color: var(--info-ink); }

    /* Tables & Mobile Card-Table Stacking */
    .table-scroll {
      overflow-x: auto;
      max-width: 100%;
    }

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
      min-width: 0;
    }

    .seat-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-top: 4px;
    }

    /* Playbooks Layout */
    .filter-status-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 36px;
      margin-bottom: 12px;
      font-size: 13px;
      color: var(--ink-secondary);
    }

    .playbooks-layout {
      display: grid;
      grid-template-columns: 310px minmax(0, 1fr);
      gap: 20px;
      align-items: start;
    }

    .playbook-list {
      border: 1px solid var(--border-hairline);
      border-radius: var(--radius-md);
      background-color: var(--bg-canvas);
      max-height: 70vh;
      overflow-y: auto;
      overscroll-behavior: contain;
    }

    .playbook-item {
      width: 100%;
      min-width: 0;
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
      overflow-wrap: anywhere;
      transition: background-color 140ms var(--ease-out);
    }

    .playbook-item[aria-current="true"] {
      background-color: var(--info-bg);
    }

    .playbook-reader-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 210px;
      gap: 20px;
      align-items: start;
      min-width: 0;
    }

    .prose {
      max-width: 65ch;
      min-width: 0;
      overflow-wrap: anywhere;
    }

    .prose h1 { font-size: 24px; margin: 0 0 12px; color: var(--ink-primary); letter-spacing: -0.02em; }
    .prose h2 { font-size: 17px; margin: 22px 0 8px; padding-bottom: 6px; border-bottom: 1px solid var(--border-hairline); color: var(--accent-navy); scroll-margin-top: 84px; letter-spacing: -0.015em; }
    .prose h3 { font-size: 15px; margin: 16px 0 6px; color: var(--ink-primary); scroll-margin-top: 84px; }
    .prose p { margin: 0 0 10px; }
    .prose ul, .prose ol { margin: 0 0 12px; padding-left: 20px; }
    .prose li { margin-bottom: 5px; }
    .prose blockquote {
      margin: 12px 0;
      padding: 10px 14px;
      background-color: var(--bg-subtle);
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
      text-underline-offset: 2px;
      font-weight: 600;
      font-family: inherit;
      font-size: inherit;
      text-align: left;
      overflow-wrap: anywhere;
      padding: 0;
      cursor: pointer;
      transition: color 140ms var(--ease-out);
    }

    .toc-aside {
      position: sticky;
      top: 76px;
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
      transition: color 140ms var(--ease-out);
    }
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
      padding: 16px max(20px, env(safe-area-inset-right, 0px)) calc(36px + env(safe-area-inset-bottom, 0px)) max(20px, env(safe-area-inset-left, 0px));
      border-top: 1px solid var(--border-hairline);
      color: var(--ink-secondary);
      font-size: 13px;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 10px;
    }

    /* Quick Jump Modal (Raycast-instant on keyboard open; ease-out on click open) */
    dialog.qj-dialog {
      margin: 10vh auto auto;
      padding: 0;
      width: min(640px, calc(100vw - 24px));
      max-height: 76dvh;
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-lg);
      background-color: var(--bg-surface);
      color: var(--ink-primary);
      box-shadow: var(--shadow-dialog);
      overflow: hidden;
      overscroll-behavior: contain;
      transform-origin: center;
      opacity: 1;
      transform: scale(1);
      transition: opacity 200ms var(--ease-out), transform 200ms var(--ease-out), display 200ms allow-discrete, overlay 200ms allow-discrete;
    }

    dialog.qj-dialog[open] {
      display: flex;
      flex-direction: column;
    }

    @starting-style {
      dialog.qj-dialog[open]:not([data-instant="true"]) {
        opacity: 0;
        transform: scale(0.96);
      }
      dialog.qj-dialog[open]:not([data-instant="true"])::backdrop {
        opacity: 0;
      }
    }

    dialog.qj-dialog[data-instant="true"],
    dialog.qj-dialog[data-instant="true"]::backdrop {
      transition-duration: 0ms;
    }

    dialog.qj-dialog::backdrop {
      background-color: var(--scrim-bg);
      opacity: 1;
      transition: opacity 200ms var(--ease-out), display 200ms allow-discrete, overlay 200ms allow-discrete;
    }

    .qj-head {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      border-bottom: 1px solid var(--border-hairline);
      flex-shrink: 0;
    }

    .qj-head svg {
      color: var(--ink-secondary);
      flex-shrink: 0;
    }

    dialog.qj-dialog .qj-input {
      border: none;
      background: transparent;
      padding: 4px 2px;
      min-height: 44px;
      font-size: 15px;
    }

    dialog.qj-dialog .qj-input:focus-visible {
      outline: none;
    }

    .qj-results {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 6px;
    }

    .qj-item {
      width: 100%;
      appearance: none;
      border: 1px solid transparent;
      background: transparent;
      color: var(--ink-primary);
      font-family: var(--font-sans);
      text-align: left;
      padding: 10px 12px;
      min-height: 44px;
      border-radius: var(--radius-sm);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .qj-item[aria-selected="true"] {
      background-color: var(--info-bg);
      border-color: var(--accent-navy);
    }

    .qj-item-text {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .qj-item-title {
      font-size: 13.5px;
      font-weight: 600;
      color: var(--ink-primary);
      overflow-wrap: anywhere;
    }

    .qj-item-sub {
      font-size: 12px;
      color: var(--ink-secondary);
      overflow-wrap: anywhere;
    }

    .qj-foot {
      padding: 8px 14px;
      border-top: 1px solid var(--border-hairline);
      background-color: var(--bg-subtle);
      font-size: 12px;
      color: var(--ink-secondary);
      display: flex;
      justify-content: space-between;
      gap: 8px;
      flex-shrink: 0;
    }

    /* Sonner-Craft Toast Stack (interruptible transitions, swipe-to-dismiss, safe areas) */
    .toast-region {
      position: fixed;
      bottom: calc(20px + env(safe-area-inset-bottom, 0px));
      right: calc(20px + env(safe-area-inset-right, 0px));
      width: min(370px, calc(100vw - 32px));
      display: flex;
      flex-direction: column-reverse;
      gap: 8px;
      z-index: 60;
      pointer-events: none;
    }

    .toast-item {
      position: relative;
      pointer-events: auto;
      background-color: var(--bg-surface);
      color: var(--ink-primary);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-md);
      padding: 11px 13px;
      box-shadow: var(--shadow-toast);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 13.5px;
      font-weight: 500;
      touch-action: pan-y;
      opacity: 0;
      transform: translateY(100%) scale(0.96);
      transition: transform 280ms var(--ease-out), opacity 240ms var(--ease-out);
    }

    /* Invisible hover gap-bridger so cursor moving between stacked toasts never un-pauses timers */
    .toast-item::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      top: -10px;
      height: 10px;
    }

    .toast-item[data-mounted="true"] {
      opacity: 1;
      transform: translateY(0) scale(1);
    }

    .toast-item[data-exiting="true"] {
      opacity: 0;
      transform: translateY(100%) scale(0.96);
    }

    .toast-item[data-dragging="true"] {
      transition: none;
      user-select: none;
      -webkit-user-select: none;
    }

    .toast-body {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      flex: 1 1 auto;
    }

    .toast-icon {
      flex-shrink: 0;
      color: var(--accent-navy);
    }

    .toast-item[data-tone="success"] .toast-icon { color: var(--keep-ink); }
    .toast-item[data-tone="warning"] .toast-icon { color: var(--caution-ink); }
    .toast-item[data-tone="error"] .toast-icon { color: var(--strike-ink); }

    .toast-msg {
      min-width: 0;
      overflow-wrap: anywhere;
    }

    .toast-actions {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }

    .toast-close-btn {
      min-width: 36px;
      padding: 4px 6px;
    }

    /* Responsive Breakpoints */
    @media (max-width: 1020px) {
      .hero-grid {
        grid-template-columns: minmax(0, 1fr);
      }
      .hero-stage {
        min-height: 0;
      }
      .proof-band {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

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
      .split-grid, .reference-split, .task-launcher-list, .scrub-pair {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    @media (pointer: coarse), (max-width: 768px) {
      input[type="text"], input[type="number"], input[type="search"], select, textarea, dialog.qj-dialog .qj-input {
        font-size: 16px;
      }
      .btn-small, .seg-btn, .seg-active-item, .preset-chip {
        min-height: 44px;
      }
      .btn-small {
        padding: 8px 12px;
      }
      .toast-close-btn {
        min-width: 44px;
        min-height: 44px;
      }
      .ref-link {
        padding: 6px 0;
        display: inline-block;
      }
    }

    @media (max-width: 768px) {
      .header-inner {
        padding: 8px max(12px, env(safe-area-inset-right, 0px)) 8px max(12px, env(safe-area-inset-left, 0px));
        flex-wrap: wrap;
        gap: 8px;
      }
      .brand {
        flex: 1 1 0%;
        min-width: 0;
      }
      .brand-title {
        font-size: 14.5px;
      }
      .kbd-hint {
        display: none;
      }
      .nav-wrap {
        order: 3;
        flex: 1 0 100%;
        justify-content: flex-start;
        padding-top: 4px;
        border-top: 1px solid var(--border-hairline);
      }
      .nav-tab {
        padding: 8px 10px;
        font-size: 13px;
      }
      .main-shell {
        padding: 14px max(12px, env(safe-area-inset-right, 0px)) 48px max(12px, env(safe-area-inset-left, 0px));
      }
      .hero-surface, .surface-section {
        padding: 16px;
      }
      .filter-status-bar {
        min-height: 44px;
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

    @media (max-width: 560px) {
      .search-btn-label {
        display: none;
      }
      .stage-head {
        flex-direction: column;
        align-items: stretch;
      }
      .seg-control {
        width: 100%;
      }
      .seg-btn, .seg-active-item {
        padding: 7px 6px;
        font-size: 12px;
      }
    }

    @media (max-width: 600px) {
      .toast-region {
        left: max(16px, env(safe-area-inset-left, 0px));
        right: max(16px, env(safe-area-inset-right, 0px));
        width: auto;
        bottom: calc(16px + env(safe-area-inset-bottom, 0px));
      }
      .proof-band {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    @media (prefers-reduced-transparency: reduce) {
      .site-header {
        background-color: var(--bg-surface);
        -webkit-backdrop-filter: none;
        backdrop-filter: none;
      }
    }

    @media (prefers-contrast: more) {
      .site-header, .surface-section, .hero-surface, .task-launch-item, .phase-step, .reference-well {
        border-color: var(--border-strong);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .hero-anim-copy, .hero-anim-stage {
        animation: reducedFade 160ms var(--ease-out) both !important;
      }
      @keyframes reducedFade {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      .toast-item:not([data-dragging="true"]):not([data-exiting="true"]) {
        transform: none !important;
      }
      .toast-item {
        transition: opacity 150ms var(--ease-out) !important;
      }
      dialog.qj-dialog:not([data-instant="true"]) {
        transform: none !important;
        transition: opacity 150ms var(--ease-out) !important;
      }
      dialog.qj-dialog:not([data-instant="true"])::backdrop {
        transition: opacity 150ms var(--ease-out) !important;
      }
      .btn-label-stack > *, .icon-swap > svg {
        transform: none !important;
        transition: opacity 120ms var(--ease-out) !important;
      }
      .seg-active-layer {
        transition: opacity 120ms var(--ease-out) !important;
      }
      .btn:active, .nav-tab:active, .subtab-btn:active, .icon-btn:active, .brand-btn:active, .preset-chip:active, .phase-step:active, .seg-btn:active {
        transform: none !important;
      }
      html {
        scroll-behavior: auto !important;
      }
    }

    @media print {
      .site-header, .subtab-strip, .subtab-wrap, .toolbar, .drop-zone, .playbook-list, .toc-aside, .toast-region, .qj-dialog, .site-footer, #mode-overview {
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
        <button class="brand-btn" id="brand-home-btn" type="button" aria-label="Modern Jury Guidance Home">
          <svg width="28" height="28" viewBox="0 0 128 128" aria-hidden="true">
            <rect x="6" y="6" width="116" height="116" rx="22" fill="#1e3a5f"></rect>
            <rect x="14" y="14" width="100" height="100" rx="16" fill="none" stroke="#e5b567" stroke-width="3"></rect>
            <line x1="64" y1="30" x2="64" y2="92" stroke="#f8f6f2" stroke-width="5" stroke-linecap="round"></line>
            <line x1="44" y1="92" x2="84" y2="92" stroke="#e5b567" stroke-width="5" stroke-linecap="round"></line>
            <line x1="34" y1="44" x2="94" y2="44" stroke="#f8f6f2" stroke-width="4" stroke-linecap="round"></line>
            <path d="M26 66 Q38 78 50 66 Z" fill="#e5b567"></path>
            <path d="M78 66 Q90 78 102 66 Z" fill="#e5b567"></path>
          </svg>
          <span class="brand-title">Modern Jury Guidance</span>
        </button>
      </div>

      <div class="nav-wrap">
        <nav class="nav-strip" id="primary-nav-strip" role="tablist" aria-label="Primary Workspace Modes">
          <button class="nav-tab" role="tab" id="tab-overview" aria-selected="true" data-mode="overview">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"></path><path d="M5 9.5V20h14V9.5"></path></svg>
            Overview
          </button>
          <button class="nav-tab" role="tab" id="tab-workbench" aria-selected="false" data-mode="workbench">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect></svg>
            Workbench
          </button>
          <button class="nav-tab" role="tab" id="tab-playbooks" aria-selected="false" data-mode="playbooks">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            Playbooks
            <span class="nav-count">50</span>
          </button>
          <button class="nav-tab" role="tab" id="tab-ethics" aria-selected="false" data-mode="ethics">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v18"></path><path d="M5 7h14"></path><path d="M3 14l2-7 2 7a2 2 0 0 1-4 0z"></path><path d="M17 14l2-7 2 7a2 2 0 0 1-4 0z"></path></svg>
            Ethics
          </button>
          <button class="nav-tab" role="tab" id="tab-rules" aria-selected="false" data-mode="rules">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>
            Auditor
            <span class="nav-count">34</span>
          </button>
        </nav>
      </div>

      <div class="header-actions">
        <button class="icon-btn" id="btn-quick-jump" type="button" aria-label="Search tools, playbooks, and statutes">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <span class="search-btn-label">Search</span>
          <span class="kbd-hint">Ctrl K</span>
        </button>
        <button class="icon-btn" id="theme-toggle" type="button" aria-label="Toggle Light or Dark Courtroom Theme">
          <span class="icon-swap" aria-hidden="true">
            <svg id="theme-icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            <svg id="theme-icon-sun" data-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line></svg>
          </span>
          <span class="btn-label-stack">
            <span id="theme-label">Dark</span>
            <span id="theme-label-alt" data-hidden="true">Light</span>
          </span>
        </button>
      </div>
    </div>
  </header>

  <main class="main-shell">
    <!-- ==================== MODE 0: OVERVIEW LANDING PAGE ==================== -->
    <section id="mode-overview" role="tabpanel" aria-labelledby="tab-overview">
      <div class="hero-surface">
        <div class="hero-grid">
          <div class="hero-copy">
            <h1 class="hero-title">The offline courthouse workbench for jury consulting.</h1>
            <div class="hero-copy-sub hero-anim-copy">
              <p class="hero-lead">Scrub juror PII before pasting into AI, analyze mock-trial spreadsheets without outlier distortion, run a live <em>voir dire</em> strike grid under Batson and CA CCP § 231.7, review draft questionnaires, and download Word-ready privileged memos—right in your browser, even with Wi-Fi turned off.</p>
              <div class="hero-cta-row">
                <button class="btn btn-primary" id="hero-open-workbench" type="button">Open Workbench</button>
                <button class="btn" id="hero-try-voirdire" type="button">Try 42-Juror Strike Grid</button>
                <button class="btn btn-quiet" id="hero-browse-playbooks" type="button">Browse Playbooks</button>
              </div>
              <div class="hero-trust-row">
                <span class="trust-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  Runs locally on this computer
                </span>
                <span class="trust-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  Zero uploads or accounts
                </span>
                <span class="trust-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  Works with Wi-Fi off
                </span>
              </div>
            </div>
          </div>

          <!-- Interactive Live Preview Stage -->
          <div class="hero-stage hero-anim-stage" aria-label="Interactive Offline Tool Preview">
            <div class="stage-head">
              <span class="stage-title">Test a live courtroom check right here</span>
              <div class="seg-control" id="hero-seg" role="tablist" aria-label="Live Preview Demos">
                <button class="seg-btn" id="hero-seg-strike" role="tab" aria-selected="true" data-preview="strike" type="button">Strike Guard</button>
                <button class="seg-btn" id="hero-seg-scrub" role="tab" aria-selected="false" data-preview="scrub" type="button">PII Scrub</button>
                <button class="seg-btn" id="hero-seg-mock" role="tab" aria-selected="false" data-preview="mock" type="button">Mock Trial</button>
                <div class="seg-active-layer" id="hero-seg-active" aria-hidden="true">
                  <span class="seg-active-item">Strike Guard</span>
                  <span class="seg-active-item">PII Scrub</span>
                  <span class="seg-active-item">Mock Trial</span>
                </div>
              </div>
            </div>

            <!-- Preview 1: Live Strike Reason Guard -->
            <div id="hero-panel-strike" class="stage-panel">
              <div class="section-desc" style="font-size:13px;">Tap a sample strike note to run the live Batson, CA CCP § 231.7, WA GR 37, and ABA 517 check:</div>
              <div id="hero-strike-chips" class="preset-chips"></div>
              <div id="hero-strike-quote" class="stage-quote"></div>
              <div id="hero-strike-result" class="hero-strike-slot" aria-live="polite"></div>
              <div class="stage-foot">
                <span id="hero-strike-box" class="tabular"></span>
                <button class="btn btn-small btn-primary" id="hero-open-vd-btn" type="button">Open 42-Juror Strike Grid</button>
              </div>
            </div>

            <!-- Preview 2: Live ABA 512 PII Scrubber -->
            <div id="hero-panel-scrub" class="stage-panel panel-hidden">
              <div class="section-desc" style="font-size:13px;">Live offline redaction on the sample vetting note before pasting into an AI tool (ABA 512):</div>
              <div class="scrub-pair">
                <div class="scrub-box">
                  <div class="scrub-box-label">Before (Raw Sample Note)</div>
                  <p id="hero-scrub-raw" class="scrub-box-text"></p>
                </div>
                <div class="scrub-box">
                  <div class="scrub-box-label">After (Scrubbed on This Device)</div>
                  <p id="hero-scrub-clean" class="scrub-box-text"></p>
                </div>
              </div>
              <div id="hero-scrub-counts" class="preset-chips"></div>
              <div class="stage-foot">
                <span>Zero network calls during masking</span>
                <button class="btn btn-small btn-primary" id="hero-open-redact-btn" type="button">Open PII Scrubber</button>
              </div>
            </div>

            <!-- Preview 3: Live Mock Trial Outlier & Small-N Math -->
            <div id="hero-panel-mock" class="stage-panel panel-hidden">
              <div class="section-desc" style="font-size:13px;">Real-time analysis of the 36-juror sample mock-trial spreadsheet:</div>
              <div id="hero-mock-split"></div>
              <div id="hero-mock-stats" class="metric-row" style="margin:0;"></div>
              <div id="hero-mock-alert"></div>
              <div class="stage-foot">
                <span>Median &amp; IQR shield valuation from outlier anchors</span>
                <button class="btn btn-small btn-primary" id="hero-open-mock-btn" type="button">Open Mock Trial Analyzer</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Section 2: Task-Oriented Workbench Launcher -->
      <div class="overview-section">
        <div class="overview-section-head">
          <div>
            <h2>What are you working on today?</h2>
            <p class="section-desc">Jump straight into any courtroom or research tool, or launch it preloaded with sample practice data.</p>
          </div>
          <button class="btn btn-small" id="overview-open-search-btn" type="button">Search All Resources</button>
        </div>

        <div class="task-launcher-list">
          <div class="task-launch-item">
            <div>
              <div class="task-launch-top">
                <div class="task-launch-title-wrap">
                  <span class="task-icon-badge" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                  </span>
                  <div>
                    <h3 class="task-launch-title">Scrub Juror PII &amp; Privilege Before AI</h3>
                    <p class="task-launch-desc">Mask juror names, SSNs, DOBs, addresses, handles, and docket numbers locally before prompting Claude, ChatGPT, or Copilot.</p>
                  </div>
                </div>
                <span class="pill pill-keep">ABA 512</span>
              </div>
            </div>
            <div class="task-launch-actions">
              <button class="btn btn-small btn-primary" data-launch-subtab="redact" type="button">Open Scrubber</button>
              <button class="btn btn-small" data-launch-subtab="redact" data-launch-demo="true" type="button">Run Sample Demo</button>
            </div>
          </div>

          <div class="task-launch-item">
            <div>
              <div class="task-launch-top">
                <div class="task-launch-title-wrap">
                  <span class="task-icon-badge" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                  </span>
                  <div>
                    <h3 class="task-launch-title">Mock Trial &amp; Focus Group Analyzer</h3>
                    <p class="task-launch-desc">Turn Qualtrics or Excel CSVs into verdict splits, Median/IQR/Trimmed Mean damages, small-N warnings, and a Research Brief.</p>
                  </div>
                </div>
                <span class="pill pill-info">ASTC Small-N</span>
              </div>
            </div>
            <div class="task-launch-actions">
              <button class="btn btn-small btn-primary" data-launch-subtab="mock" type="button">Open Analyzer</button>
              <button class="btn btn-small" data-launch-subtab="mock" data-launch-demo="true" type="button">Run 36-Juror Demo</button>
            </div>
          </div>

          <div class="task-launch-item">
            <div>
              <div class="task-launch-top">
                <div class="task-launch-title-wrap">
                  <span class="task-icon-badge" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"></rect><line x1="3" y1="10" x2="21" y2="10"></line><line x1="9" y1="4" x2="9" y2="20"></line></svg>
                  </span>
                  <div>
                    <h3 class="task-launch-title">Live Voir Dire Strike Grid</h3>
                    <p class="task-launch-desc">Manage the active jury box, alternates, remaining peremptories, Next-In-Box replacements, and real-time Batson/CCP § 231.7 checks.</p>
                  </div>
                </div>
                <span class="pill pill-caution">CCP § 231.7</span>
              </div>
            </div>
            <div class="task-launch-actions">
              <button class="btn btn-small btn-primary" data-launch-subtab="voirdire" type="button">Open Strike Grid</button>
              <button class="btn btn-small" data-launch-subtab="voirdire" data-launch-demo="true" type="button">Run 42-Juror Demo</button>
            </div>
          </div>

          <div class="task-launch-item">
            <div>
              <div class="task-launch-top">
                <div class="task-launch-title-wrap">
                  <span class="task-icon-badge" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>
                  </span>
                  <div>
                    <h3 class="task-launch-title">SJQ &amp; Oral Voir Dire Quality Check</h3>
                    <p class="task-launch-desc">Catch leading phrasing, double-barreled items, privacy traps, missing cause probes, reading grade level, and juror timing.</p>
                  </div>
                </div>
                <span class="pill pill-info">Questionnaire QA</span>
              </div>
            </div>
            <div class="task-launch-actions">
              <button class="btn btn-small btn-primary" data-launch-subtab="sjq" type="button">Open Quality Check</button>
              <button class="btn btn-small" data-launch-subtab="sjq" data-launch-demo="true" type="button">Review Sample SJQ</button>
            </div>
          </div>

          <div class="task-launch-item task-launch-item-wide">
            <div>
              <div class="task-launch-top">
                <div class="task-launch-title-wrap">
                  <span class="task-icon-badge" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
                  </span>
                  <div>
                    <h3 class="task-launch-title">Privileged Work-Product Deliverable Builder</h3>
                    <p class="task-launch-desc">Generate 10 consulting templates pre-stamped for counsel-supervised work product—recruit specs, SJQ drafts, executive juror profiles, theme reports, and shadow-jury debriefs—ready to download for Microsoft Word (.doc).</p>
                  </div>
                </div>
                <span class="pill pill-keep">10 Word (.doc) Templates</span>
              </div>
            </div>
            <div class="task-launch-actions">
              <button class="btn btn-small btn-primary" data-launch-subtab="scaffold" type="button">Open Template Builder</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Section 3: End-to-End Trial Consulting Lifecycle -->
      <div class="overview-section">
        <div class="overview-section-head">
          <div>
            <h2>End-to-End Trial Consulting Lifecycle</h2>
            <p class="section-desc">Select any phase to open its ASTC and ABA methodology playbooks directly.</p>
          </div>
        </div>

        <div class="lifecycle-grid">
          <button class="phase-step" data-phase-target="intake" type="button">
            <div class="phase-step-head">
              <span class="phase-num">01</span>
              <span class="pill pill-info">5 Playbooks</span>
            </div>
            <span class="phase-title">Case Intake &amp; Kovel Privilege</span>
            <span class="phase-note">Conflict checks, NDAs, counsel-directed retention, and FRCP 26 firewalls.</span>
          </button>

          <button class="phase-step" data-phase-target="pretrial-research" type="button">
            <div class="phase-step-head">
              <span class="phase-num">02</span>
              <span class="pill pill-info">14 Playbooks</span>
            </div>
            <span class="phase-title">Mock Trials &amp; Surveys</span>
            <span class="phase-note">Balanced stimuli, venue screeners, small-N rigor, and damages outlier checks.</span>
          </button>

          <button class="phase-step" data-phase-target="voir-dire" data-category-target="sjq-voir-dire-design" type="button">
            <div class="phase-step-head">
              <span class="phase-num">03</span>
              <span class="pill pill-info">5 Playbooks</span>
            </div>
            <span class="phase-title">SJQ &amp; Oral Voir Dire Craft</span>
            <span class="phase-note">Open-ended questions, cause rehabilitation loops, and time-limited federal prep.</span>
          </button>

          <button class="phase-step" data-phase-target="voir-dire" data-category-target="venire-research-social-media" type="button">
            <div class="phase-step-head">
              <span class="phase-num">04</span>
              <span class="pill pill-keep">ABA 466</span>
            </div>
            <span class="phase-title">Passive Venire Vetting</span>
            <span class="phase-note">Standing-order verification, 3-identifier collision checks, zero ex parte contact.</span>
          </button>

          <button class="phase-step" data-phase-target="voir-dire" data-category-target="jury-selection-batson-compliance" type="button">
            <div class="phase-step-head">
              <span class="phase-num">05</span>
              <span class="pill pill-caution">ABA 517</span>
            </div>
            <span class="phase-title">Live Selection &amp; Batson Guard</span>
            <span class="phase-note">Next-In-Box math, backstrike tactics, and CCP § 231.7 / GR 37 strike records.</span>
          </button>

          <button class="phase-step" data-phase-target="witness-prep" type="button">
            <div class="phase-step-head">
              <span class="phase-num">06</span>
              <span class="pill pill-info">8 Playbooks</span>
            </div>
            <span class="phase-title">Witness Prep &amp; Case Themes</span>
            <span class="phase-note">Ethical communication clarity, 30(b)(6) prep, and cognitive visual persuasion.</span>
          </button>

          <button class="phase-step" data-phase-target="post-trial" type="button">
            <div class="phase-step-head">
              <span class="phase-num">07</span>
              <span class="pill pill-info">5 Playbooks</span>
            </div>
            <span class="phase-title">Trial Monitoring &amp; Post-Trial</span>
            <span class="phase-note">Shadow jury debriefs, closing pivots, permissible juror interviews, and PII purge.</span>
          </button>
        </div>
      </div>

      <!-- Section 4: Proof & Direct Reference Access -->
      <div class="overview-section" style="margin-bottom:0;">
        <div class="proof-band">
          <div class="metric-cell">
            <div class="metric-label">Methodology Playbooks</div>
            <div class="metric-value tabular">50</div>
            <div class="metric-note">Across 11 practice categories</div>
          </div>
          <div class="metric-cell">
            <div class="metric-label">Readiness &amp; Ethics Rules</div>
            <div class="metric-value tabular">34</div>
            <div class="metric-note">Privilege, Batson, ABA 466 &amp; 512</div>
          </div>
          <div class="metric-cell">
            <div class="metric-label">Word-Ready Templates</div>
            <div class="metric-value tabular">10</div>
            <div class="metric-note">Pre-stamped Attorney Work Product</div>
          </div>
          <div class="metric-cell">
            <div class="metric-label">Network Uploads</div>
            <div class="metric-value tabular">0</div>
            <div class="metric-note">Runs strictly on this device</div>
          </div>
        </div>

        <div class="reference-split">
          <div class="reference-well">
            <div>
              <h3>2026 Ethics, Privilege &amp; Jury Selection Authorities</h3>
              <p>Quick-reference obligations for ASTC Standards, ABA Formal Opinions 466, 512, and 517, FRCP 26 / Kovel, California CCP § 231.7 (civil expansion Jan 1, 2026), Washington GR 37, and Arizona cause-only selection.</p>
            </div>
            <div class="toolbar">
              <button class="btn btn-small btn-primary" id="overview-open-ethics" type="button">Open Ethics &amp; Statutes</button>
            </div>
          </div>

          <div class="reference-well">
            <div>
              <h3>34-Rule Readiness &amp; Compliance Auditor</h3>
              <p>Paste any draft memo, strike record, or survey to get an instant 0–100 score and plain-English fix instructions before sharing with retaining counsel.</p>
            </div>
            <div class="toolbar">
              <button class="btn btn-small btn-primary" id="overview-open-auditor" type="button">Open Readiness Auditor</button>
              <button class="btn btn-small" id="overview-run-audit-demo" type="button">Audit Sample Draft</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== MODE 1: COURTHOUSE WORKBENCH ==================== -->
    <section id="mode-workbench" class="panel-hidden" role="tabpanel" aria-labelledby="tab-workbench">
      <div class="subtab-wrap">
        <div class="subtab-strip" id="workbench-subtab-strip" role="tablist" aria-label="Courthouse Workbench Tools">
          <button class="subtab-btn" role="tab" aria-selected="true" data-subtab="redact">Scrub Before AI</button>
          <button class="subtab-btn" role="tab" aria-selected="false" data-subtab="mock">Mock Trial Analyzer</button>
          <button class="subtab-btn" role="tab" aria-selected="false" data-subtab="voirdire">Live Voir Dire Strike Grid</button>
          <button class="subtab-btn" role="tab" aria-selected="false" data-subtab="sjq">SJQ &amp; Survey Quality Check</button>
          <button class="subtab-btn" role="tab" aria-selected="false" data-subtab="scaffold">Work-Product Builder</button>
        </div>
      </div>

      <!-- SUBTAB 1: SCRUB BEFORE AI -->
      <div id="subtab-redact" class="surface-section">
        <div class="section-head">
          <div>
            <h1>Scrub Juror PII &amp; Privilege Before AI</h1>
            <p class="section-desc">Mask juror names, SSNs, DOBs, home addresses, phone numbers, emails, social handles, and docket numbers offline inside your browser before pasting into Claude, ChatGPT, or Copilot (ABA Formal Opinion 512).</p>
          </div>
          <div class="toolbar">
            <button class="btn" id="btn-redact-demo" type="button">Load Sample Note</button>
            <button class="btn btn-primary" id="btn-redact-run" type="button">Scrub Juror PII &amp; Privilege Before AI</button>
          </div>
        </div>

        <div class="drop-zone" id="redact-drop">
          <span>Drag and drop a text note or spreadsheet (.csv) file here — or paste notes below. Nothing ever leaves this device.</span>
          <label class="btn btn-small" for="redact-file-input">Choose Local File</label>
          <input class="file-input-hidden" id="redact-file-input" type="file" accept=".txt,.md,.csv">
        </div>

        <div class="split-grid">
          <div class="field">
            <label for="redact-input">Raw Notes, Questionnaire, or Deliberation Excerpt</label>
            <textarea id="redact-input" dir="auto" placeholder="Paste juror notes, vetting text, or mock-trial transcript excerpt here..."></textarea>
          </div>
          <div class="field">
            <label for="redact-output">Redacted AI-Safe Output</label>
            <textarea id="redact-output" dir="auto" class="code-area" readonly placeholder="Click 'Scrub Juror PII &amp; Privilege Before AI' to generate ABA 512 safe output..."></textarea>
            <div class="toolbar" style="margin-top:8px;">
              <button class="btn btn-primary" id="btn-redact-copy" type="button">
                <span class="btn-label-stack">
                  <span class="copy-lbl-default">Copy Scrubbed Text for AI</span>
                  <span class="copy-lbl-done" data-hidden="true">Copied to Clipboard</span>
                </span>
              </button>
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
            <button class="btn btn-primary" id="btn-mock-demo" type="button">Load 36-Juror Sample Mock Trial</button>
            <button class="btn" id="btn-mock-template" type="button">Download Blank Excel CSV Template</button>
          </div>
        </div>

        <div class="drop-zone" id="mock-drop">
          <span>Drop your Qualtrics or Excel mock-trial CSV here (processed 100% offline on this device).</span>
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
            <button class="btn btn-primary" id="btn-vd-demo" type="button">Load 42-Juror Sample Venire</button>
            <button class="btn" id="btn-vd-template" type="button">Download Blank Venire CSV Template</button>
          </div>
        </div>

        <div class="drop-zone" id="vd-drop">
          <span>Drop a court venire CSV here (or click Load 42-Juror Sample Venire to test courtroom strike math immediately).</span>
          <label class="btn btn-small" for="vd-file-input">Upload Venire CSV</label>
          <input class="file-input-hidden" id="vd-file-input" type="file" accept=".csv,.txt">
        </div>

        <div class="field-grid">
          <div class="field">
            <label for="vd-box-size">Jury Box Size</label>
            <input id="vd-box-size" type="number" inputmode="numeric" min="4" max="16" value="12">
          </div>
          <div class="field">
            <label for="vd-alternates">Alternates</label>
            <input id="vd-alternates" type="number" inputmode="numeric" min="0" max="6" value="2">
          </div>
          <div class="field">
            <label for="vd-p-strikes">Plaintiff Peremptory Strikes</label>
            <input id="vd-p-strikes" type="number" inputmode="numeric" min="0" max="20" value="4">
          </div>
          <div class="field">
            <label for="vd-d-strikes">Defense Peremptory Strikes</label>
            <input id="vd-d-strikes" type="number" inputmode="numeric" min="0" max="20" value="4">
          </div>
        </div>

        <div class="well" style="margin-bottom:16px;">
          <div class="field">
            <label for="vd-strike-check-input">Check Strike Reasons (Batson / CA CCP § 231.7 / WA GR 37 / ABA 517) Before Counsel Stands Up</label>
            <input id="vd-strike-check-input" type="text" dir="auto" placeholder="Type proposed peremptory rationale (e.g., SJQ Q5 verbatim quote and specific case nexus) to verify compliance...">
          </div>
          <div id="vd-strike-check-result" class="strike-check-slot" aria-live="polite"></div>
        </div>

        <div id="vd-board-output" aria-live="polite"></div>
      </div>

      <!-- SUBTAB 4: SJQ & SURVEY QUALITY CHECK -->
      <div id="subtab-sjq" class="surface-section panel-hidden">
        <div class="section-head">
          <div>
            <h1>SJQ, Oral Voir Dire &amp; Survey Quality Check</h1>
            <p class="section-desc">Flag leading or loaded wording, double-barreled questions, judicial-strike privacy traps, missing cause-challenge probes, reading grade level, and estimated juror completion minutes.</p>
          </div>
          <div class="toolbar">
            <button class="btn" id="btn-sjq-demo" type="button">Load Sample SJQ</button>
            <button class="btn btn-primary" id="btn-sjq-run" type="button">Review Questionnaire</button>
          </div>
        </div>

        <div class="field">
          <label for="sjq-input">Draft Supplemental Juror Questionnaire or Voir Dire Outline</label>
          <textarea id="sjq-input" dir="auto" placeholder="Paste numbered draft questionnaire items here..."></textarea>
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
            <button class="btn" id="btn-scaffold-copy" type="button">
              <span class="btn-label-stack">
                <span class="copy-lbl-default">Copy Draft for AI</span>
                <span class="copy-lbl-done" data-hidden="true">Copied Draft</span>
              </span>
            </button>
          </div>
        </div>

        <div class="field-grid">
          <div class="field">
            <label for="sc-template">Select Work-Product Template (10)</label>
            <select id="sc-template"></select>
          </div>
          <div class="field">
            <label for="sc-matter">Blinded Matter Code</label>
            <input id="sc-matter" type="text" autocapitalize="none" autocorrect="off" value="MATTER-2026-001">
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
          <button class="btn btn-small" id="btn-sc-raw" type="button" aria-pressed="false">Plain Text View</button>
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
            <button class="btn btn-primary" id="btn-guide-copy" type="button">
              <span class="btn-label-stack">
                <span class="copy-lbl-default">Copy Playbook for AI</span>
                <span class="copy-lbl-done" data-hidden="true">Copied Playbook</span>
              </span>
            </button>
            <button class="btn" id="btn-guide-print" type="button">Print Trial Binder Copy</button>
          </div>
        </div>

        <div class="field-grid">
          <div class="field">
            <label for="pb-search">Search Playbooks in Plain English</label>
            <input id="pb-search" type="search" enterkeyhint="search" placeholder="Search CCP 231.7, mock trial damages, ABA 466, witness prep...">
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

        <div class="filter-status-bar">
          <span id="pb-count" class="tabular">Showing 50 of 50 playbooks</span>
          <button class="btn btn-small panel-hidden" id="btn-pb-reset" type="button">Reset Filters</button>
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
        <div class="section-head" style="border-bottom:none;margin-bottom:8px;padding-bottom:0;">
          <div>
            <h2 style="font-size:19px;">Presumptively Invalid Strike-Reason Lookup (CA CCP § 231.7 &amp; WA GR 37)</h2>
          </div>
          <span id="ccp-count" class="metric-note tabular"></span>
        </div>
        <div class="field" style="max-width:460px;margin-bottom:12px;">
          <label for="ccp-lookup-input">Filter Presumptively Invalid Categories</label>
          <input id="ccp-lookup-input" type="search" enterkeyhint="search" placeholder="Filter by keyword (e.g., police, accent, neighborhood, eye contact)...">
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
            <p class="section-desc">Paste any memo, strike sheet, SJQ, or mock-trial summary below to run all 34 ethics, privilege, bias-compliance, and methodology checks locally on this device.</p>
          </div>
          <div class="toolbar">
            <button class="btn" id="btn-audit-demo" type="button">Load Sample Compliance Draft</button>
            <button class="btn btn-primary" id="btn-audit-run" type="button">Run 34-Rule Readiness Audit</button>
          </div>
        </div>

        <div class="field">
          <label for="audit-text-input">Paste Work-Product Draft to Audit Offline</label>
          <textarea id="audit-text-input" dir="auto" placeholder="Paste any consulting memo, strike notes, SJQ draft, or research brief here..."></textarea>
        </div>
        <div id="audit-live-result" aria-live="polite"></div>

        <hr class="hairline">
        <div class="section-head" style="border-bottom:none;margin-bottom:8px;padding-bottom:0;">
          <div>
            <h2>34-Rule Compliance Catalog</h2>
            <p class="section-desc">Filter all 34 ethics, privilege, and bias-compliance checks built into this workbench. <span id="rules-count" class="tabular"></span></p>
          </div>
          <div class="field" style="flex:0 1 260px;max-width:100%;min-width:0;">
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
    <span>Modern Jury Guidance (Apache-2.0) — 100% Open-Source Neutral &amp; Offline on Your Device.</span>
    <span>Informational trial-consulting methodology &amp; ethics tooling for counsel-supervised practice. Not legal advice.</span>
  </footer>

  <!-- Quick Jump Command Dialog -->
  <dialog id="quick-jump-dialog" class="qj-dialog" aria-labelledby="qj-title">
    <div class="qj-head">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      <span id="qj-title" class="file-input-hidden">Quick Jump Search</span>
      <input id="qj-input" class="qj-input" type="search" enterkeyhint="go" autocomplete="off" placeholder="Jump to any tool, playbook, template, or ethics standard...">
      <button class="btn btn-small" id="qj-close" type="button" aria-label="Close Search">Esc</button>
    </div>
    <div id="qj-results" class="qj-results" role="listbox" aria-label="Matching Resources"></div>
    <div class="qj-foot">
      <span>Use Up/Down arrows and Enter to jump</span>
      <span>100% local offline index</span>
    </div>
  </dialog>

  <div id="toast-region" class="toast-region" aria-live="polite" aria-label="Notifications"></div>

  <script src="./data.js"></script>
  <script src="./engines.js"></script>
  <script>
${renderDocsClientScript()}
  </script>
</body>
</html>
`;
}
