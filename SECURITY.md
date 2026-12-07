# Security & Privacy Policy

## Privacy-by-Architecture Guarantee

Modern Jury Guidance is engineered to process highly sensitive litigation workflows—including juror PII, venire sheets, Supplemental Juror Questionnaires, and attorney work product—strictly **offline in local RAM**:
- Zero outbound network requests in runtime CLI or browser code.
- Zero external CDNs, external fonts, third-party analytics, or telemetry beacons.
- Zero `innerHTML` DOM sinks in `docs/index.html` (all rendering uses strict `document.createElement` and `textContent` construction to prevent cross-site scripting).
- Zero runtime or development npm dependencies (eliminating third-party supply-chain risk).

## Reporting a Security or Privacy Vulnerability

If you discover a security bug (such as an XSS vector in the offline browser workbench, a redaction bypass in `redact`, or a scanner bypass in `ethics-scan`), please report it privately via GitHub Security Advisories or email `security@modern-jury-guidance.org` rather than opening a public issue with live exploit details.

Please include:
1. Description of the issue and reproduction steps (using **100% synthetic data only**—never send real juror PII or client confidential materials!).
2. Affected module or rule ID.
3. Suggested mitigation if known.

We aim to acknowledge reports within 72 hours and issue verified fixes promptly.
