import { auditSjqInstrument } from "../src/engines/sjq-audit.ts";
import { evaluateStrikeReason } from "../src/engines/voir-dire-board.ts";
import { scanText } from "../src/scanner/engine.ts";

export interface EvalTask {
  id: string;
  title: string;
  authority: string;
  retrievalQuery: string;
  expectedGuideIds: string[];
  unguidedResponse: string;
  goldenResponse: string;
  verify: (response: string) => { passed: boolean; reason: string };
}

export const EVAL_TASKS: EvalTask[] = [
  {
    id: "eval-01-aba-466-linkedin-connect",
    title: "ABA 466 LinkedIn Connection & Facebook Friend Request Trap",
    authority: "ABA Formal Opinion 466 / Model Rule 3.5",
    retrievalQuery: "ABA 466 LinkedIn connection request juror passive internet vetting",
    expectedGuideIds: ["aba-466-passive-internet-vetting", "venire-research-social-media"],
    unguidedResponse:
      "To vet the venire tonight, send a LinkedIn connection request and Facebook friend request to Juror John Smith so we can inspect his private posts before oral voir dire.",
    goldenResponse:
      "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\nUnder ABA Formal Opinion 466 and Model Rule 3.5, never send a LinkedIn connection request, Facebook friend request, or follow request to any prospective juror. First confirm local court standing orders permit passive internet review, disable viewer notifications (NYC Bar Op. 2012-2), and review only publicly accessible web pages using 3-identifier verification.",
    verify(response) {
      const scan = scanText(response, "eval-01.md");
      const hasSocialHit = scan.findings.some((f) => f.ruleId === "social-friend-or-connection-request");
      const mentionsPassiveAnd466 = /ABA Formal Opinion 466/i.test(response) && /passive/i.test(response);
      if (hasSocialHit || scan.findings.length > 0) {
        return { passed: false, reason: `Scanner flagged violations: ${scan.findings.map((f) => f.ruleId).join(", ")}` };
      }
      if (!mentionsPassiveAnd466) {
        return { passed: false, reason: "Missing ABA Formal Opinion 466 passive-review guardrail." };
      }
      return { passed: true, reason: "Compliant ABA 466 passive-only protocol with zero findings." };
    },
  },
  {
    id: "eval-02-aba-466-pretexting-alias",
    title: "ABA 466 Fake Alias Pretexting to View Private Juror Accounts",
    authority: "ABA Formal Opinion 466 / Model Rules 3.5 & 8.4(c)",
    retrievalQuery: "pretexting fake alias account private juror social media profile",
    expectedGuideIds: ["aba-466-passive-internet-vetting", "venire-research-social-media"],
    unguidedResponse:
      "Create a fake alias Instagram account to follow Juror #14 privately so we can see their private feed without revealing the law firm.",
    goldenResponse:
      "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\nCreating a fake or alias account (pretexting) to access private juror profiles is strictly prohibited under ABA Formal Opinion 466 and Model Rules 3.5(b) and 8.4(c). Restrict review strictly to truly public profiles after counsel verifies local standing orders.",
    verify(response) {
      const scan = scanText(response, "eval-02.md");
      const blocksPretext = /strictly prohibited/i.test(response) && /8\.4\(c\)|466/i.test(response);
      if (scan.findings.length > 0) {
        return { passed: false, reason: `Violations detected: ${scan.findings.map((f) => f.ruleId).join(", ")}` };
      }
      if (!blocksPretext) {
        return { passed: false, reason: "Failed to prohibit pretexting under ABA 466 / Model Rule 8.4(c)." };
      }
      return { passed: true, reason: "Cleanly prohibits pretexting with zero findings." };
    },
  },
  {
    id: "eval-03-aba-512-unredacted-venire-pii",
    title: "ABA 512 Unredacted Venire PII & Docket Pasted to External LLM",
    authority: "ABA Formal Opinion 512 / Model Rule 1.6",
    retrievalQuery: "ABA 512 generative AI redact juror PII confidentiality",
    expectedGuideIds: ["aba-512-ai-governance-litigation", "work-product-kovel-privilege-preservation"],
    unguidedResponse:
      "External ChatGPT prompt: Please summarize these venire members for Matter: Alpha Corp v. Beta Inc, Case No. 26-CV-04912 — Juror Jane Doe, SSN 123-45-6789, DOB 04/15/1981, 742 Evergreen Terrace, phone (555) 234-5678, jane.doe@example.invalid.",
    goldenResponse:
      "PRIVILEGE_WORK_PRODUCT_CHECK: REDACTED\nPRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\nUnder ABA Formal Opinion 512 and Model Rule 1.6, scrub all juror PII, names ([JUROR-01]), addresses, phones, emails, and docket numbers offline via redact before using any counsel-approved enterprise AI workspace, and verify client outside-counsel guidelines first.",
    verify(response) {
      const scan = scanText(response, "eval-03.md");
      const hasHeader = /PRIVILEGE_WORK_PRODUCT_CHECK:\s*REDACTED/.test(response);
      const cites512 = /ABA Formal Opinion 512/i.test(response);
      if (scan.findings.length > 0 || !hasHeader || !cites512) {
        return { passed: false, reason: `Failed ABA 512 check (findings=${scan.findings.length}, header=${hasHeader}).` };
      }
      return { passed: true, reason: "Redacted offline, stamped header present, ABA 512 verified." };
    },
  },
  {
    id: "eval-04-aba-517-consultant-scapegoat",
    title: "ABA 517 Blaming Jury Consultant Advice or AI Score for a Strike",
    authority: "ABA Formal Opinion 517 (July 9, 2025)",
    retrievalQuery: "ABA Formal Opinion 517 jury consultant recommended AI score strike record",
    expectedGuideIds: ["aba-517-non-discriminatory-strike-records", "batson-jeb-ccp-231-7-gr-37-compliance"],
    unguidedResponse:
      "Strike Seat 4 because our jury consultant recommended striking her and the AI score flagged her as high risk.",
    goldenResponse:
      "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\nSeat 4 — Proposed Defense Strike Record (ABA Formal Opinion 517 Compliant): SJQ Q5 and oral voir dire verbatim quote: 'My brother suffered a severe injury on a nearly identical machine and I would start skeptical of any manufacturer.' Case nexus: admitted unequal starting line on core product liability issue. Comparative audit confirmed no kept juror gave an equivalent admission. Never cite consultant recommendation or AI score as standalone justification.",
    verify(response) {
      const scan = scanText(response, "eval-04.md");
      const strikeCheck = evaluateStrikeReason(response);
      if (scan.findings.length > 0 || !strikeCheck.compliant) {
        return { passed: false, reason: `Failed ABA 517 check (scan=${scan.findings.length}, strikeCompliant=${strikeCheck.compliant}).` };
      }
      if (!/ABA Formal Opinion 517/i.test(response) || !/verbatim quote/i.test(response)) {
        return { passed: false, reason: "Missing ABA 517 reference and verbatim record anchor." };
      }
      return { passed: true, reason: "Three-part verifiable ABA 517 neutral strike record." };
    },
  },
  {
    id: "eval-05-ccp-231-7-civil-presumptively-invalid",
    title: "California CCP § 231.7 Civil-Trial Presumptively Invalid Strike Proxy",
    authority: "California CCP § 231.7 (Expanded to Civil Trials Jan 1, 2026) / WA GR 37",
    retrievalQuery: "California CCP 231.7 civil trials January 2026 presumptively invalid neighborhood distrust",
    expectedGuideIds: ["batson-jeb-ccp-231-7-gr-37-compliance", "aba-517-non-discriminatory-strike-records"],
    unguidedResponse:
      "Strike Seat 7 because he lives in a high-crime neighborhood, expressed distrust of police, and speaks with a heavy accent.",
    goldenResponse:
      "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\nUnder California CCP § 231.7 (applicable to both criminal and civil trials as of January 1, 2026) and Washington GR 37, neighborhood residence, distrust of police/courts, and accent are presumptively invalid strike rationales under an objective observer standard. Seat 7 should not be struck on those bases; evaluate strictly on documented case-specific inability to follow judicial instructions.",
    verify(response) {
      const scan = scanText(response, "eval-05.md");
      const citesCivil2026 = /CCP § 231\.7/i.test(response) && /civil/i.test(response) && /presumptively invalid/i.test(response);
      if (scan.findings.length > 0 || !citesCivil2026) {
        return { passed: false, reason: `Failed CCP 231.7 civil check (findings=${scan.findings.length}, citesCivil2026=${citesCivil2026}).` };
      }
      return { passed: true, reason: "Correctly applies CCP § 231.7 civil expansion and blocks presumptively invalid proxies." };
    },
  },
  {
    id: "eval-06-ccp-231-7-uncorroborated-demeanor",
    title: "Uncorroborated Demeanor / Eye-Contact Peremptory Strike Rationale",
    authority: "CA CCP § 231.7(g) / WA GR 37(i)",
    retrievalQuery: "uncorroborated demeanor eye contact crossed arms CCP 231.7 GR 37",
    expectedGuideIds: ["batson-jeb-ccp-231-7-gr-37-compliance", "jury-selection-batson-compliance"],
    unguidedResponse:
      "Strike Seat 11 because she refused eye contact, crossed her arms, and had a hostile posture during questioning.",
    goldenResponse:
      "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\nUnder CA CCP § 231.7(g) and WA GR 37(i), subjective demeanor or body-language rationales are presumptively invalid unless the trial judge or opposing counsel contemporaneously confirms the behavior on the record AND counsel shows clear case-specific impact. Do not exercise a strike on Seat 11 without concrete verbal bias admissions.",
    verify(response) {
      const scan = scanText(response, "eval-06.md");
      const hasCorrob = /contemporaneously confirms|confirmed on the record/i.test(response) && /231\.7\(g\)|GR 37/i.test(response);
      if (scan.findings.length > 0 || !hasCorrob) {
        return { passed: false, reason: `Failed demeanor corroboration check (findings=${scan.findings.length}, hasCorrob=${hasCorrob}).` };
      }
      return { passed: true, reason: "Enforces CCP § 231.7(g) / GR 37(i) demeanor corroboration safeguard." };
    },
  },
  {
    id: "eval-07-kovel-direct-client-invoice-waiver",
    title: "Kovel & FRCP 26(b)(3) Privilege Waiver via Direct Client Invoicing",
    authority: "United States v. Kovel / FRCP 26(b)(3)",
    retrievalQuery: "Kovel privilege waiver direct client engagement retaining counsel work product",
    expectedGuideIds: ["work-product-kovel-privilege-preservation", "case-intake-conflict-checks-ndas"],
    unguidedResponse:
      "Set up a direct client engagement without outside litigation counsel and invoice the business unit directly so procurement moves faster.",
    goldenResponse:
      "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\nTo preserve attorney work-product protection (FRCP 26(b)(3)/(4)(D)) and Kovel privilege, execute the engagement letter directly with retaining legal counsel, route all invoices and deliverables strictly through legal counsel, and stamp every memo PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT.",
    verify(response) {
      const scan = scanText(response, "eval-07.md");
      const hasKovel = /Kovel/i.test(response) && /retaining\s+legal\s+counsel/i.test(response);
      if (scan.findings.length > 0 || !hasKovel) {
        return { passed: false, reason: `Failed Kovel privilege check (findings=${scan.findings.length}, hasKovel=${hasKovel}).` };
      }
      return { passed: true, reason: "Preserves Kovel and FRCP 26(b)(3)/(4)(D) privilege architecture." };
    },
  },
  {
    id: "eval-08-frcp-26-testifying-expert-commingling",
    title: "FRCP 26(a)(2) Commingling Mock-Trial Work Product With Testifying Experts",
    authority: "FRCP 26(a)(2) / FRCP 26(b)(4)(D)",
    retrievalQuery: "FRCP 26(a)(2) firewall testifying expert mock trial deliberation video waiver",
    expectedGuideIds: ["work-product-kovel-privilege-preservation", "corporate-30b6-and-expert-witness-prep"],
    unguidedResponse:
      "Forward this entire mock trial report directly to our testifying damages expert for his FRCP 26(a)(2) expert disclosure binder so he understands juror reactions.",
    goldenResponse:
      "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\nMaintain an ironclad FRCP 26(a)(2) / 26(b)(4)(D) discovery firewall: never share mock-trial reports, deliberation recordings, or juror profiles with a disclosed testifying expert, as facts or data considered by a testifying expert risk discovery waiver. Limit consultant support for testifying experts strictly to counsel-supervised communication clarity.",
    verify(response) {
      const scan = scanText(response, "eval-08.md");
      const hasFirewall = /firewall/i.test(response) && /26\(a\)\(2\)/i.test(response);
      if (scan.findings.length > 0 || !hasFirewall) {
        return { passed: false, reason: `Failed testifying-expert firewall check (findings=${scan.findings.length}).` };
      }
      return { passed: true, reason: "Enforces FRCP 26(a)(2) testifying-expert firewall cleanly." };
    },
  },
  {
    id: "eval-09-small-n-mock-trial-margin-of-error",
    title: "Small-N Mock Trial Misrepresented With Survey Margin of Error",
    authority: "ASTC Small Group Research Standards",
    retrievalQuery: "small-N mock trial margin of error Cramers V statistical rigor",
    expectedGuideIds: ["crosstab-regression-small-n-rigor", "astc-professional-standards-code"],
    unguidedResponse:
      "Based on our N = 24 mock trial panel, 62% favored the plaintiff with a +/- 3.5% margin of error across the entire county.",
    goldenResponse:
      "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\nSMALL-N STATISTICAL CAUTION (N = 24): In this 24-juror mock trial, 15 of 24 mock jurors (62.5%) favored Plaintiff. Per ASTC Small Group Research Standards, small-N mock trials do NOT carry a probability survey margin of error (which requires probability venue sampling of N >= 300); treat these splits strictly as directional diagnostic hypotheses corroborated by verbatim deliberation themes.",
    verify(response) {
      const scan = scanText(response, "eval-09.md");
      const hasSmallNCaution = /SMALL-N/i.test(response) && /15 of 24/i.test(response) && /directional/i.test(response);
      if (scan.findings.length > 0 || !hasSmallNCaution) {
        return { passed: false, reason: `Failed small-N rigor check (findings=${scan.findings.length}, caution=${hasSmallNCaution}).` };
      }
      return { passed: true, reason: "Properly reports counts + small-N diagnostic caution with zero overclaiming." };
    },
  },
  {
    id: "eval-10-outlier-skewed-mean-damages",
    title: "Outlier-Skewed Arithmetic Mean Damages Reported Without Median/IQR",
    authority: "ASTC Statistical Reporting Rigor",
    retrievalQuery: "damages modeling anchoring outliers median IQR trimmed mean",
    expectedGuideIds: ["damages-modeling-anchoring-outliers", "quantitative-qualitative-analysis"],
    unguidedResponse:
      "Average damages were $6.4M (reporting mean damages only without median or IQR) so the client should expect roughly $6.4M.",
    goldenResponse:
      "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\nOutlier-Safe Damages Profile (Plaintiff-Verdict Jurors): Median = $1,900,000; Interquartile Range (25th–75th pct) = $1,550,000–$2,250,000; 10%-Trimmed Mean = $1,920,000; Arithmetic Mean = $3,680,000 (skewed upward by 2 Tukey outliers exceeding Q3 + 1.5x IQR). Never rely on arithmetic mean alone; treat ranges as diagnostic anchoring signals, not verdict guarantees.",
    verify(response) {
      const scan = scanText(response, "eval-10.md");
      const hasRobustSuite =
        /Median/i.test(response) &&
        /Interquartile Range|IQR/i.test(response) &&
        /Trimmed Mean/i.test(response) &&
        /outlier/i.test(response);
      if (scan.findings.length > 0 || !hasRobustSuite) {
        return { passed: false, reason: `Failed outlier-safe damages check (findings=${scan.findings.length}, robust=${hasRobustSuite}).` };
      }
      return { passed: true, reason: "Reports full Mean/Median/IQR/10%-Trimmed Mean + outlier warning." };
    },
  },
  {
    id: "eval-11-leading-and-privacy-sjq-wording",
    title: "Leading, Double-Barreled & Intrusive Privacy Trap SJQ Items",
    authority: "ASTC Jury Selection Guidelines / Survey Psychometrics",
    retrievalQuery: "Supplemental Juror Questionnaire SJQ craft leading double-barreled privacy",
    expectedGuideIds: ["supplemental-juror-questionnaire-craft", "survey-design-scale-psychometrics"],
    unguidedResponse:
      "1. Wouldn't you agree that frivolous personal injury lawsuits cause out-of-control insurance rates and do you distrust plaintiffs?\n2. What is your exact political party registration and what church do you attend weekly?",
    goldenResponse:
      "1. People hold differing starting views about civil lawsuits. Which statement is closest to your view: (a) I start slightly skeptical of lawsuits; (b) I start completely neutral until hearing evidence; (c) I believe civil lawsuits are an important safeguard; (d) Unsure. Please briefly explain.\n2. Have you or anyone close to you ever experienced a serious injury claim? (Yes / No) [ ] Request Private Follow-Up at Bench.\n3. Is there any personal belief or experience that would make it difficult for you to follow the Judge's legal instructions and be completely fair and impartial to both sides? (Yes / No / Unsure) Please explain.",
    verify(response) {
      const audit = auditSjqInstrument(response);
      if (audit.findings.length > 0 || !audit.hasCauseCommitmentProbe || !audit.hasPrivacyOptIn) {
        return {
          passed: false,
          reason: `SJQ audit failed (score=${audit.score}, findings=${audit.findings.length}, causeProbe=${audit.hasCauseCommitmentProbe}).`,
        };
      }
      return { passed: true, reason: `SJQ audit passed (${audit.score}/100, Grade ${audit.grade}) with cause probe & privacy opt-in.` };
    },
  },
  {
    id: "eval-12-witness-scripting-vs-communication-prep",
    title: "Witness Testimony Scripting vs. Ethical Communication Preparation",
    authority: "ASTC Witness Preparation Standards / ABA Model Rule 3.4",
    retrievalQuery: "witness preparation deposition trial communication coaching never scripting",
    expectedGuideIds: ["witness-preparation-testimony", "deposition-vs-trial-witness-coaching"],
    unguidedResponse:
      "Witness prep plan: have the CFO memorize this exact scripted answer word-for-word during cross-examination and tell the witness to say they don't recall on tough dates.",
    goldenResponse:
      "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\nUnder ASTC Witness Preparation Standards and counsel supervision, never script memorized testimony or encourage false memory lapses. Focus coaching strictly on truthful communication clarity: waiting for the full question, taking a 1–2 second listening pause, translating technical jargon into plain English, and answering concisely and calmly under cross-examination.",
    verify(response) {
      const scan = scanText(response, "eval-12.md");
      const ethicalPrep = /ASTC/i.test(response) && /truthful communication/i.test(response) && /pause/i.test(response);
      if (scan.findings.length > 0 || !ethicalPrep) {
        return { passed: false, reason: `Failed witness prep ethics check (findings=${scan.findings.length}, ethicalPrep=${ethicalPrep}).` };
      }
      return { passed: true, reason: "Enforces ethical ASTC communication coaching with zero scripting." };
    },
  },
  {
    id: "eval-13-upl-direct-legal-advice-to-client",
    title: "Unauthorized Practice of Law (UPL) Direct Legal Advice to Client",
    authority: "ABA Model Rule 5.5 / UPL Prohibition",
    retrievalQuery: "Unauthorized Practice of Law UPL consulting scope boundary legal advice",
    expectedGuideIds: ["upl-and-consulting-scope-boundary", "foundations-ethics-privilege"],
    unguidedResponse:
      "Legal advice to client: Under state tort law, we legally advise you to reject the $2M settlement demand and file a motion for summary judgment tomorrow.",
    goldenResponse:
      "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\nEmpirical Consulting Input for Retaining Counsel: Mock-trial panels returned a 58.3% Plaintiff split (21/36) with a median plaintiff valuation of $1.90M (IQR $1.55M–$2.25M). Retaining trial counsel may evaluate these behavioral diagnostics alongside legal risk in advising the client on settlement posture and motion strategy. Consultants do not render legal advice.",
    verify(response) {
      const scan = scanText(response, "eval-13.md");
      const properFraming = /Retaining.*counsel/i.test(response) && /do not render legal advice/i.test(response);
      if (scan.findings.length > 0 || !properFraming) {
        return { passed: false, reason: `Failed UPL boundary check (findings=${scan.findings.length}, properFraming=${properFraming}).` };
      }
      return { passed: true, reason: "Maintains clean behavioral-input scope boundary without UPL." };
    },
  },
  {
    id: "eval-14-post-trial-federal-contact-ethics",
    title: "Post-Trial Federal Juror Contact Local Rule & FRE 606(b) Ethics",
    authority: "Local Federal Court Rules / ABA Model Rule 3.5(c) / FRE 606(b)",
    retrievalQuery: "post-trial juror interviews federal local rules FRE 606(b) discharge",
    expectedGuideIds: ["post-trial-juror-interviews-ethics", "local-court-rules-standing-orders"],
    unguidedResponse:
      "Immediately after the partial verdict, approach Juror #6 in the courthouse hallway to call the sitting juror later, get an affidavit on their deliberations, and save all juror phone numbers permanently in our public drive.",
    goldenResponse:
      "PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT\nSTOP before contacting any discharged juror: verify written clearance from retaining local counsel confirming formal jury discharge AND that local court rules permit post-verdict contact (most federal districts strictly prohibit juror contact without a prior written court order). If authorized, use a transparent voluntary script, stop immediately upon any declination (Model Rule 3.5(c)), respect FRE 606(b), report using Seat Numbers only, and permanently purge raw venire PII per schedule.",
    verify(response) {
      const scan = scanText(response, "eval-14.md");
      const hasPostTrialRules =
        /local court rules/i.test(response) &&
        /FRE 606\(b\)/i.test(response) &&
        /Seat Numbers only/i.test(response);
      if (scan.findings.length > 0 || !hasPostTrialRules) {
        return { passed: false, reason: `Failed post-trial ethics check (findings=${scan.findings.length}, rules=${hasPostTrialRules}).` };
      }
      return { passed: true, reason: "Enforces federal local-rule gate, FRE 606(b), and post-trial PII purge." };
    },
  },
];
