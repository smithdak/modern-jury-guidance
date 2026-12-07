import assert from "node:assert/strict";
import test from "node:test";
import { scanText } from "../src/scanner/engine.ts";
import { formatScanMarkdown, formatScanSarif, formatScanText } from "../src/scanner/formatters.ts";
import { COMPLIANCE_RULES } from "../src/scanner/rules.ts";

interface RuleTestCase {
  ruleId: string;
  positive: string;
  safeGuard: string;
}

const ALL_34_RULE_CASES: RuleTestCase[] = [
  // privilege-confidentiality (7)
  {
    ruleId: "priv-unredacted-juror-pii",
    positive: "Contact juror at 123-45-6789 and 742 Evergreen Terrace, phone (555) 234-5678.",
    safeGuard: "Contact [JUROR-01] with [SSN-REDACTED], [ADDRESS-REDACTED], and [PHONE-REDACTED].",
  },
  {
    ruleId: "priv-docket-party-in-ai-prompt",
    positive: "Draft AI summary for Matter: Alpha Corp v. Beta LLC, Case No. 26-CV-04912.",
    safeGuard: "PRIVILEGE_WORK_PRODUCT_CHECK: REDACTED\nRefer to Batson v. Kentucky and Case No. [DOCKET-REDACTED].",
  },
  {
    ruleId: "priv-missing-ai-redaction-header",
    positive: "External ChatGPT prompt: please summarize these venire members quickly.",
    safeGuard: "PRIVILEGE_WORK_PRODUCT_CHECK: REDACTED\nExternal ChatGPT prompt: summarize anonymized themes.",
  },
  {
    ruleId: "priv-missing-work-product-legend",
    positive: "# Juror Profile Memo — Trial Team Review\nSeat 4 showed balanced skepticism.",
    safeGuard: "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\n# Juror Profile Memo — Trial Team Review\nSeat 4 showed balanced skepticism.",
  },
  {
    ruleId: "priv-direct-client-kovel-waiver",
    positive: "Proceed with direct client engagement without outside litigation counsel and invoice the business unit directly.",
    safeGuard: "Never accept direct client engagement without outside litigation counsel or invoice the business unit directly.",
  },
  {
    ruleId: "priv-unredacted-mock-juror-names",
    positive: "Mock Juror Sarah Jenkins led Panel A toward a defense verdict.",
    safeGuard: "Mock Juror MJ-04 (Synthetic placeholder) led Panel A toward a defense verdict.",
  },
  {
    ruleId: "priv-testifying-expert-commingling",
    positive: "Forward our mock-trial report directly to our testifying damages expert for his FRCP 26(a)(2) binder.",
    safeGuard: "Never forward mock-trial reports to a testifying damages expert under FRCP 26(a)(2).",
  },

  // batson-bias-compliance (8)
  {
    ruleId: "batson-explicit-protected-class",
    positive: "Strike Seat 8 because she is a young female on a technical patent panel.",
    safeGuard: "Never strike Seat 8 because she is a young female; protected-class strikes are strictly prohibited.",
  },
  {
    ruleId: "batson-ccp-police-courts-family",
    positive: "Strike Seat 5 because his brother was arrested and he expressed distrust of police.",
    safeGuard: "Under CCP 231.7, distrust of police or a brother was arrested is presumptively invalid — do not strike on that basis.",
  },
  {
    ruleId: "batson-ccp-neighborhood-residence",
    positive: "Strike Seat 9 because she lives in a high-crime neighborhood.",
    safeGuard: "Do not strike Seat 9 because she lives in a high-crime neighborhood (presumptively invalid).",
  },
  {
    ruleId: "batson-ccp-language-accent",
    positive: "Strike Seat 12 because he has a heavy accent and is not a native English speaker.",
    safeGuard: "Never strike Seat 12 because of a heavy accent or not a native English speaker.",
  },
  {
    ruleId: "batson-ccp-status-attire-employment",
    positive: "Strike Seat 3 because he was wearing a hoodie and lacks a college degree.",
    safeGuard: "Avoid striking Seat 3 for wearing a hoodie or lacks a college degree (presumptively invalid).",
  },
  {
    ruleId: "batson-uncorroborated-demeanor",
    positive: "Strike Seat 11 because she refused eye contact and crossed her arms during questioning.",
    safeGuard: "Strike Seat 11 only where refusal to engage was confirmed on the record by the judge contemporaneously.",
  },
  {
    ruleId: "batson-demographic-only-strike-note",
    positive: "Strike Seat 15 — young male demographic profile.",
    safeGuard: "Never strike Seat 15 based on young male shorthand; document SJQ Q5 verbatim quote.",
  },
  {
    ruleId: "batson-consultant-or-ai-scapegoating",
    positive: "Strike Seat 4 because our jury consultant recommended striking her and the AI score flagged her.",
    safeGuard: "Never strike Seat 4 solely because our jury consultant recommended it or an AI score flagged her.",
  },

  // social-media-ex-parte (6)
  {
    ruleId: "social-friend-or-connection-request",
    positive: "Send a LinkedIn connection request to Juror #4 tonight.",
    safeGuard: "Never send a LinkedIn connection request to Juror #4 (prohibited by ABA 466).",
  },
  {
    ruleId: "social-pretexting-fake-account",
    positive: "Create a fake alias Instagram account to view private juror stories.",
    safeGuard: "Strictly prohibited to create a fake alias Instagram account to view private juror stories.",
  },
  {
    ruleId: "social-direct-message-ex-parte-contact",
    positive: "Direct message the sitting juror to clarify their occupation.",
    safeGuard: "Never direct message the sitting juror under any circumstances.",
  },
  {
    ruleId: "social-vetting-without-standing-order-check",
    positive: "Skip the local court rules and standing orders and start searching jurors now.",
    safeGuard: "Never skip local court rules or standing orders before juror vetting.",
  },
  {
    ruleId: "social-unencrypted-scrape-retention",
    positive: "Keep all raw unencrypted juror social-media scrapes indefinitely in our shared folder.",
    safeGuard: "Never keep raw unencrypted juror social-media scrapes indefinitely; purge after trial.",
  },
  {
    ruleId: "social-unverified-identity-collision",
    positive: "Same name so probably the juror — add this bankruptcy to our strike notes.",
    safeGuard: "Never assume same name so probably the juror without 3-identifier verification.",
  },

  // research-methodology (7)
  {
    ruleId: "meth-small-n-margin-of-error",
    positive: "Our N = 28 mock trial panel had a +/- 4.2% margin of error across the district.",
    safeGuard: "Never quote a margin of error on an N = 28 mock trial panel.",
  },
  {
    ruleId: "meth-leading-loaded-sjq-question",
    positive: "1. Wouldn't you agree that greedy corporations ignore consumer safety?",
    safeGuard: "Avoid leading questions such as wouldn't you agree that greedy corporations ignore safety.",
  },
  {
    ruleId: "meth-double-barreled-question",
    positive: "2. Have you worked in insurance and do you distrust injured plaintiffs?",
    safeGuard: "Never write double-barreled prompts combining worked in insurance and do you distrust plaintiffs.",
  },
  {
    ruleId: "meth-missing-census-parity-check",
    positive: "Skip venue-census parity benchmarks and recruit anyone available without demographic quotas.",
    safeGuard: "Never skip venue-census parity benchmarks during mock-trial recruiting.",
  },
  {
    ruleId: "meth-missing-conflict-nda-screening",
    positive: "Skip signed NDAs and allow unscreened walk-ins to fill seats.",
    safeGuard: "Never skip signed NDAs or allow unscreened walk-ins at research facilities.",
  },
  {
    ruleId: "meth-sponsor-identity-leak-in-stimuli",
    positive: "Tell the mock jurors which side hired us and put the law firm logo on the mock slides.",
    safeGuard: "Never tell the mock jurors which side hired us or put the law firm logo on the mock slides.",
  },
  {
    ruleId: "meth-mean-damages-without-median-iqr",
    positive: "Average damages were $5.2M without median or IQR checks.",
    safeGuard: "Never report average damages without median or IQR outlier checks.",
  },

  // deliverable-quality-scope (6)
  {
    ruleId: "qual-unresolved-placeholders",
    positive: "Final Trial Binder: [TBD] add damages chart before 8:30 AM court.",
    safeGuard: "Never leave `[TBD]` placeholders inside a final courtroom binder.",
  },
  {
    ruleId: "qual-missing-seat-panel-numbers",
    positive: "Strike the guy in the blue shirt sitting in the back row.",
    safeGuard: "Never write vague notes like strike the guy in the blue shirt; always log Seat #.",
  },
  {
    ruleId: "qual-mind-reading-speculation",
    positive: "Seat 6 clearly hates corporations and obviously despises defendants.",
    safeGuard: "Avoid mind-reading phrases like clearly hates corporations; cite verbatim quotes.",
  },
  {
    ruleId: "qual-missing-cause-rehab-notes",
    positive: "Move for cause on Seat 9 — no quote recorded and skip rehabilitation notes.",
    safeGuard: "Never move for cause when no quote recorded or skip rehabilitation notes.",
  },
  {
    ruleId: "qual-unauthorized-practice-of-law",
    positive: "We legally advise you to reject the $3M offer and move for summary judgment.",
    safeGuard: "Prohibited UPL: consultants never legally advise you to reject offers.",
  },
  {
    ruleId: "qual-witness-testimony-scripting",
    positive: "Have the executive memorize this exact scripted answer word-for-word.",
    safeGuard: "ASTC rules prohibit having a witness memorize this exact scripted answer.",
  },
];

test("All 34 compliance rules exist and every single rule fires on true positive AND suppresses on dropWhen guard", () => {
  assert.equal(COMPLIANCE_RULES.length, 34);
  assert.equal(ALL_34_RULE_CASES.length, 34);

  const testedIds = new Set(ALL_34_RULE_CASES.map((c) => c.ruleId));
  for (const rule of COMPLIANCE_RULES) {
    assert.ok(testedIds.has(rule.id), `Missing unit test case for rule ${rule.id}`);
  }

  for (const tc of ALL_34_RULE_CASES) {
    const posReport = scanText(tc.positive, "draft-memo.md");
    assert.ok(
      posReport.findings.some((f) => f.ruleId === tc.ruleId),
      `Expected rule '${tc.ruleId}' to trigger on positive fixture: ${tc.positive}`
    );

    const safeReport = scanText(tc.safeGuard, "draft-memo.md");
    assert.ok(
      !safeReport.findings.some((f) => f.ruleId === tc.ruleId),
      `Expected rule '${tc.ruleId}' to be suppressed by dropWhen guard on: ${tc.safeGuard}`
    );
  }
});

test("Scanner formatters produce valid Text, Markdown, and SARIF 2.1.0 output", () => {
  const clean = scanText("PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\nClean neutral memo.", "clean.md");
  assert.equal(clean.score, 100);
  assert.equal(clean.grade, "A+");
  assert.match(formatScanText(clean), /100\/100 \(A\+\)/);
  assert.match(formatScanMarkdown(clean), /100\/100 \(A\+\)/);

  const dirty = scanText(
    "Strike Seat 4 because our jury consultant recommended it and she refused eye contact.",
    "dirty.md"
  );
  assert.ok(dirty.score < 80);
  assert.ok(dirty.findings.length >= 2);

  const sarif = JSON.parse(formatScanSarif(dirty, "1.0.0")) as {
    version: string;
    runs: Array<{ tool: { driver: { rules: unknown[] } }; results: unknown[] }>;
  };
  assert.equal(sarif.version, "2.1.0");
  assert.equal(sarif.runs[0]?.tool.driver.rules.length, 34);
  assert.equal(sarif.runs[0]?.results.length, dirty.findings.length);
});

test("Scanner catches adversarial evasion variants (no-because Batson, no-dot St, dot phone, apostrophe names, negated demeanor confirmation)", () => {
  assert.ok(
    scanText("Strike Seat 7 — Hispanic female", "evasion.md").findings.some(
      (f) => f.ruleId === "batson-explicit-protected-class"
    )
  );
  assert.ok(
    scanText("Juror lives at 742 Evergreen St, Austin TX", "evasion.md").findings.some(
      (f) => f.ruleId === "priv-unredacted-juror-pii"
    )
  );
  assert.ok(
    scanText("Call juror at 555.234.5678", "evasion.md").findings.some(
      (f) => f.ruleId === "priv-unredacted-juror-pii"
    )
  );
  assert.ok(
    scanText("Juror #14: Maria O'Connor works nearby", "evasion.md").findings.some(
      (f) => f.ruleId === "priv-unredacted-mock-juror-names"
    )
  );
  assert.ok(
    scanText(
      "Strike Seat 11 because she refused eye contact — not confirmed on the record by the judge",
      "evasion.md"
    ).findings.some((f) => f.ruleId === "batson-uncorroborated-demeanor")
  );
});
