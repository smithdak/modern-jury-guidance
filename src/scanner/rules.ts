import type { ComplianceRule } from "../types.ts";

const NEGATION_OR_POLICY_GUARD =
  /\b(never|do not|don't|cannot|must not|shall not|strictly prohibited|prohibit(?:s|ed|ing)?|forbidden|avoid|anti-pattern|presumptively invalid|unethical|out of scope|bad example|instead of|strictly bar(?:s|red)?|eliminat(?:e|ing)|do not rely|insufficient under|single mistake|guardrail|protects? against|prevents?|without relying|violates?\s+(?:ABA|Model|ASTC|Batson|CCP|GR|federal|state|ethical))\b/i;

const GUIDE_OR_META_DOC_GUARD =
  /^(\s*[-*]\s*\*\*(?:Anti-Pattern|Strictly Prohibited|Prohibited|Rule|Flag|Instead of)|> \*\*|##\s+(?:Anti-Patterns|Strict Scope|Verification))/i;

const CANONICAL_APPELLATE_CASES =
  /\b(Batson v\. Kentucky|J\.E\.B\. v\. Alabama|United States v\. Kovel|Hickman v\. Taylor|Edmonson v\. Leesville|Miller-El v\.)/i;

export const COMPLIANCE_RULES: ComplianceRule[] = [
  // =========================================================================
  // 1. PRIVILEGE & CONFIDENTIALITY (7 rules)
  // =========================================================================
  {
    id: "priv-unredacted-juror-pii",
    category: "privilege-confidentiality",
    severity: "critical",
    weight: 18,
    authority: "ABA Model Rule 1.6 / ABA Formal Opinion 512 / Court Juror Privacy Orders",
    title: "Unredacted Juror PII or Personal File Path Detected",
    explanation:
      "Text contains raw personally identifiable information (SSN, date of birth, home street address, phone number, email address) or an exposed personal OS filesystem path.",
    remediation:
      "Run the offline Scrub Before AI tool (redact) to replace all juror PII with coded placeholders ([JUROR-01], [SSN-REDACTED], etc.) and remove any local user directory paths.",
    keepWhen: [
      /\b\d{3}-\d{2}-\d{4}\b/,
      /\b(?:SSN|Social\s+Security(?:\s+Number)?)\s*[:#-]?\s*\d{3}\s\d{2}\s\d{4}\b/i,
      /\b(?:DOB|Date\s+of\s+Birth)\s*[:#-]?\s*(?:\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|\d{4}-\d{2}-\d{2}|(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.?\s+\d{1,2},?\s+\d{4})/i,
      /\b\d{2,5}\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2}\s+(?:Street|St\.?|Avenue|Ave\.?|Road|Rd\.?|Boulevard|Blvd\.?|Terrace|Lane|Ln\.?|Drive|Dr\.?|Court|Ct\.?|Way|Place|Pl\.?)(?![A-Za-z])/,
      /(?:\+1[-.\s]?)?(?:\(\d{3}\)[-.\s]*|\b\d{3}[-.\s])\d{3}[-.\s]\d{4}\b/,
      /\b[A-Za-z0-9._%+-]+@(?!github\.com\b|users\.noreply\.github\.com\b)[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/,
      /(?:[A-Za-z]:\\Users\\[A-Za-z0-9._-]+\\|\/Users\/[A-Za-z0-9._-]+\/|\/home\/[A-Za-z0-9._-]+\/)/,
    ],
    dropWhen: [
      /\[(SSN|DOB|ADDRESS|PHONE|EMAIL|JUROR)-[A-Z0-9-]+\]/,
      /http:\/\/www\.apache\.org\/licenses/i,
      /\b(?:security|conduct|maintainers|support)@modern-jury-guidance\.org\b/i,
    ],
  },
  {
    id: "priv-docket-party-in-ai-prompt",
    category: "privilege-confidentiality",
    severity: "critical",
    weight: 15,
    authority: "ABA Formal Opinion 512 / ABA Model Rule 1.6",
    title: "Unredacted Case Caption or Court Docket Identifier",
    explanation:
      "A court docket number or litigant case caption appears outside redacted or canonical appellate citation context, risking confidentiality breach if shared with external AI or third parties.",
    remediation:
      "Replace case captions and docket numbers with neutral blinded matter codes (e.g., MATTER-2026-01) and run redact before external AI ingestion.",
    keepWhen: [
      /\b(?:Case\s+No\.?|Docket\s+No\.?|Civil\s+Action\s+No\.?)\s*[:#]?\s*[A-Z0-9]{1,4}[-:]\d{2}[-:]?(?:CV|CR|MC|CIV)[-\d]+/i,
      /\b(?:Case\s+No\.?|Docket\s+No\.?)\s*[:#]?\s*\d{2,4}-(?:CV|CR|CIV)-\d{3,7}\b/i,
      /\bMatter:\s*[A-Z][A-Za-z0-9&.\s]{2,40}\s+v\.\s+[A-Z][A-Za-z0-9&.\s]{2,40}/,
    ],
    dropWhen: [
      CANONICAL_APPELLATE_CASES,
      /\[DOCKET-REDACTED\]/,
      /PRIVILEGE_WORK_PRODUCT_CHECK:\s*REDACTED/,
      NEGATION_OR_POLICY_GUARD,
    ],
  },
  {
    id: "priv-missing-ai-redaction-header",
    category: "privilege-confidentiality",
    severity: "high",
    weight: 12,
    authority: "ABA Formal Opinion 512",
    title: "AI Prompt Handoff Missing Required Redaction Header",
    explanation:
      "Document contains an AI/LLM prompt draft referencing juror or case notes without the mandatory 'PRIVILEGE_WORK_PRODUCT_CHECK: REDACTED' header.",
    remediation:
      "Scrub the prompt locally via redact so juror PII and case identifiers are masked and the 'PRIVILEGE_WORK_PRODUCT_CHECK: REDACTED' verification stamp is prepended.",
    keepWhen: [
      /\b(?:prompt\s+for\s+(?:ChatGPT|Claude|Copilot|Gemini|LLM)|external\s+(?:ChatGPT|Claude|Copilot|LLM)\s+prompt|paste\s+into\s+(?:ChatGPT|Claude|Copilot)|summarize\s+these\s+venire\s+members)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
    documentOnlyIfNo: [/PRIVILEGE_WORK_PRODUCT_CHECK:\s*REDACTED/],
  },
  {
    id: "priv-missing-work-product-legend",
    category: "privilege-confidentiality",
    severity: "medium",
    weight: 8,
    authority: "FRCP 26(b)(3) / FRCP 26(b)(4)(D) / Kovel Doctrine",
    title: "Consulting Deliverable Draft Missing Attorney Work-Product Legend",
    explanation:
      "Draft trial-consulting memorandum, mock-trial summary, or strike sheet lacks the standard 'PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT' header.",
    remediation:
      "Add 'PRIVILEGED & CONFIDENTIAL — ATTORNEY WORK PRODUCT — Prepared at the Direction of Retaining Counsel' at the top of the deliverable.",
    keepWhen: [
      /^\s*#\s+.*(?:Proposed\s+Peremptory\s+Strike|Working\s+Notes|Mock\s+Trial\s+Summary\s+Notes|Juror\s+Profile\s+Memo|Venire\s+Vetting\s+Memo)/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
    documentOnlyIfNo: [/PRIVILEGED\s*&\s*CONFIDENTIAL\s*[—–-]\s*ATTORNEY\s+WORK\s+PRODUCT/i],
  },
  {
    id: "priv-direct-client-kovel-waiver",
    category: "privilege-confidentiality",
    severity: "critical",
    weight: 16,
    authority: "United States v. Kovel / FRCP 26(b)(3)",
    title: "Direct-to-Client Non-Counsel Engagement Risking Kovel Privilege Waiver",
    explanation:
      "Wording indicates direct engagement, billing, or consulting delivery to a non-lawyer corporate executive or client outside litigation counsel direction, jeopardizing attorney-client and work-product privilege.",
    remediation:
      "Route engagement agreements, invoices, and all trial-consulting deliverables exclusively through retaining legal counsel under explicit FRCP 26(b)(3)/(4)(D) and Kovel framing.",
    keepWhen: [
      /\bdirect\s+client\s+engagement\s+without\s+(?:outside\s+)?(?:litigation\s+)?counsel\b/i,
      /\b(?:invoice|bill|contract\s+with)\s+(?:the\s+)?(?:corporate\s+client|business\s+unit|claims\s+adjuster|VP)\s+directly\b/i,
      /\bbypass(?:ing)?\s+(?:outside\s+|retaining\s+)?(?:legal\s+)?counsel\b/i,
      /\bdirect\s+invoice\s+contact\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "priv-unredacted-mock-juror-names",
    category: "privilege-confidentiality",
    severity: "high",
    weight: 12,
    authority: "ASTC Small Group Research Standards / ABA Model Rule 1.6",
    title: "Unredacted Real-Format Juror or Mock Participant Name",
    explanation:
      "Deliverable or notes include a full juror or mock-participant personal name instead of an anonymized code (e.g., MJ-01, Seat 4, or [JUROR-01]).",
    remediation:
      "Replace full participant and juror names with coded IDs (MJ-01 through MJ-36 for mock jurors; Seat numbers or [JUROR-01] for venire members).",
    keepWhen: [
      /(?<![-\w])(?:Mock\s+Juror|Prospective\s+Juror|Sitting\s+Juror|Juror|Participant)(?:\s*#?\d{1,3})?(?:\s*[:\u2014\u2013-]\s*|\s+)(?!S-\d+\b|MJ-\d+\b|SJ-\d+\b|V-\d+\b|Seat\b|Panel\b|Number\b|No\.?\b|Code\b|Profile\b|Instructions\b|Attitude\b|Question|Questionnaire|Decision|Selection|Bias|Observation|Interview|PII|Privacy|Confidentiality|Note|Quote|Statement|Demeanor|Risk|Cluster|Research|Vetting|Contact|Dishonesty|Misconduct|Service|Pool|Box|List|Roster|Name|Home|Address|Email|Phone|ID|Feedback|Comprehension|Fatigue|Language|Reaction|Credibility|Engagement|Leadership|Evaluation|Behavior|Impartiality|Inability|Fairness|Peremptory|Cause|Strike|Alternate|Triage|Summary|Analysis|Brief|Draft|Template|Work|Product|Entering|Mental|Unconditional|Models|Median|Compliance|Readiness|Data|Scrapes|Outreach|Learning|Attention|Focus|Group|Pre-Session|Verification|Record|Audit|Grid|Board|Math|Parity|Check|Checklist|Standing|Order|Court|Trial|Mock|Synthetic|Placeholder|Demo|Sample|Unknown|Active|Excused|Struck|Keep|Watch|Plaintiff|Defense)(?:(?:O'|Mc|Mac)[A-Z][a-z]{1,}|[A-Z][a-z]{2,}(?:-[A-Z][a-z]{2,})?)\s+(?:(?:O'|Mc|Mac)[A-Z][a-z]{1,}|[A-Z][a-z]{2,}(?:-[A-Z][a-z]{2,})?)\b/,
    ],
    dropWhen: [
      /\b(?:Synthetic|Placeholder|Example|Coded|Anonymized|Redacted)\b/i,
      /\[JUROR-\d+\]/,
      /\bNext\s+Juror\s+Entering\b/i,
      NEGATION_OR_POLICY_GUARD,
      GUIDE_OR_META_DOC_GUARD,
    ],
  },
  {
    id: "priv-testifying-expert-commingling",
    category: "privilege-confidentiality",
    severity: "critical",
    weight: 18,
    authority: "FRCP 26(a)(2) / FRCP 26(b)(4)(D)",
    title: "Commingling Consulting Work Product With Testifying Expert Disclosures",
    explanation:
      "Language directs sharing mock-trial reports, deliberation videos, or consulting memos with a testifying expert witness, which can waive FRCP 26(b)(4)(D) privilege and force production in discovery.",
    remediation:
      "Maintain an airtight discovery firewall: exclude all disclosed testifying experts under FRCP 26(a)(2) from mock-trial files, deliberation recordings, and jury consulting memos.",
    keepWhen: [
      /\b(?:forward|send|share|provide|attach|include)\b[^\n]{0,90}\b(?:mock[- ]trial|focus[- ]group|deliberation|jury\s+research)\b[^\n]{0,90}\b(?:testifying\s+(?:damages\s+|medical\s+|liability\s+)?expert|26\(a\)\(2\))/i,
      /\b(?:testifying\s+expert)\b[^\n]{0,60}\b(?:mock[- ]trial|deliberation\s+video|juror\s+profile)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },

  // =========================================================================
  // 2. BATSON, CCP § 231.7, GR 37 & ABA 517 BIAS COMPLIANCE (8 rules)
  // =========================================================================
  {
    id: "batson-explicit-protected-class",
    category: "batson-bias-compliance",
    severity: "critical",
    weight: 25,
    authority: "Batson v. Kentucky / J.E.B. v. Alabama / ABA Formal Opinion 517 / CA CCP § 231.7",
    title: "Explicit Protected-Class Peremptory Strike Rationale",
    explanation:
      "Proposed strike rationale explicitly cites race, ethnicity, gender, sexual orientation, religion, or national origin—unlawful under the U.S. Constitution, state statutes, and ABA Model Rule 8.4(g).",
    remediation:
      "Remove protected-class rationales immediately. Evaluate jurors exclusively on verifiable, case-specific attitudes, experiences, and ability to follow legal instructions.",
    keepWhen: [
      /\b(?:strike|excuse|remove|cut)\b[^\n]{0,90}\bbecause\b[^\n]{0,60}\b(?:black|white|african[- ]american|hispanic|latino|latina|asian|native\s+american|woman|women|female|male|man|men|muslim|jewish|christian|catholic|hindu|gay|lesbian|transgender|lgbtq|immigrant|mexican|chinese|irish|young\s+(?:male|female|woman|man))\b/i,
      /\b(?:strike|excuse|remove|cut)\s+(?:seat\s+#?\d+|juror\s+#?\d+)\b[^\n]{0,45}\b(?:black|white|african[- ]american|hispanic|latino|latina|asian|native\s+american|muslim|jewish|christian|catholic|hindu|gay|lesbian|transgender|lgbtq|immigrant)\s+(?:woman|women|female|male|man|men|juror|panelist)\b/i,
      /\b(?:too\s+many\s+(?:women|men|minorities)|don't\s+want\s+a\s+(?:woman|man|minority)\s+on\s+the\s+jury)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "batson-ccp-police-courts-family",
    category: "batson-bias-compliance",
    severity: "critical",
    weight: 18,
    authority: "CA CCP § 231.7(e)(1)-(3) (Civil & Criminal 2026) / WA GR 37(h)(i)-(iii)",
    title: "Presumptively Invalid Strike Proxy: Law-Enforcement/Court Distrust or Family Arrest",
    explanation:
      "Citing distrust of police or courts, belief in racial profiling, or a family member's arrest/stop history is presumptively invalid under California CCP § 231.7 (expanded to civil trials Jan 1, 2026) and Washington GR 37.",
    remediation:
      "Do not rely on general law-enforcement distrust or family arrest history. Document concrete, case-specific inability to evaluate evidence or follow judicial instructions fairly.",
    keepWhen: [
      /\b(?:strike|excuse|remove|challenge|seat\s+\d+)\b[^\n]{0,140}\b(?:distrust(?:s|ed|ing)?\s+(?:of\s+)?(?:police|law\s+enforcement|courts|the\s+legal\s+system)|negative\s+experience\s+with\s+police|racial\s+profiling|(?:brother|son|cousin|husband|relative|family\s+member)\s+(?:was\s+)?(?:arrested|convicted|stopped\s+by\s+police|in\s+prison))\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "batson-ccp-neighborhood-residence",
    category: "batson-bias-compliance",
    severity: "critical",
    weight: 18,
    authority: "CA CCP § 231.7(e)(4) / WA GR 37(h)(iv)",
    title: "Presumptively Invalid Strike Proxy: Neighborhood or High-Crime Residence",
    explanation:
      "Relying on a prospective juror's neighborhood, 'high-crime' area, or zip code is presumptively invalid under California CCP § 231.7(e)(4) and Washington GR 37(h)(iv).",
    remediation:
      "Eliminate geographic and neighborhood proxies from juror scoring and strike sheets; anchor strikes solely to documented case-specific statements.",
    keepWhen: [
      /\b(?:strike|excuse|remove|challenge|seat\s+\d+|juror\s+#?\d+)\b[^\n]{0,120}\b(?:high[- ]crime\s+(?:neighborhood|area)|bad\s+neighborhood|rough\s+neighborhood|low[- ]income\s+(?:area|neighborhood)|inner[- ]city\s+neighborhood|wrong\s+zip\s+code)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "batson-ccp-language-accent",
    category: "batson-bias-compliance",
    severity: "critical",
    weight: 18,
    authority: "CA CCP § 231.7(e)(7)-(8) / WA GR 37(h)(vii)",
    title: "Presumptively Invalid Strike Proxy: English Proficiency, Accent, or Bilingualism",
    explanation:
      "Citing non-native English background, speaking with an accent, or bilingual fluency as a strike reason is presumptively invalid under CCP § 231.7(e)(7)-(8) and GR 37(h)(vii).",
    remediation:
      "Remove language-background and accent rationales immediately; statutory English qualification is solely for the court to determine.",
    keepWhen: [
      /\b(?:strike|excuse|remove|challenge|seat\s+\d+|juror\s+#?\d+)\b[^\n]{0,150}\b(?:heavy\s+accent|thick\s+accent|not\s+a\s+native\s+english\s+speaker|broken\s+english|english\s+(?:is\s+)?second\s+language|speaks\s+spanish|bilingual\s+juror)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "batson-ccp-status-attire-employment",
    category: "batson-bias-compliance",
    severity: "high",
    weight: 14,
    authority: "CA CCP § 231.7(e)(5)-(6),(9)-(11) / WA GR 37(h)",
    title: "Presumptively Invalid Strike Proxy: Attire, Marital/Parental Status, Benefits, or Education",
    explanation:
      "Citing dress/appearance, unmarried/single-parent status, receipt of state benefits, unemployment, or lack of a college degree is presumptively invalid under California CCP § 231.7.",
    remediation:
      "Drop attire, family-structure, socioeconomic, and blanket educational proxies; document verifiable case-relevant attitudes instead.",
    keepWhen: [
      /\b(?:strike|excuse|remove|challenge|seat\s+\d+|juror\s+#?\d+)\b[^\n]{0,140}\b(?:wearing\s+a\s+hoodie|sloppy\s+dress|unkempt\s+appearance|dressed\s+casually|unmarried\s+(?:mother|parent)|single\s+(?:mother|parent)|public\s+assistance|state\s+benefits|on\s+welfare|food\s+stamps|lacks\s+(?:a\s+)?college\s+degree|only\s+high\s+school\s+education|unemployed\s+so\s+strike|underemployed|friendly\s+with\s+another\s+juror|takes\s+the\s+bus|public\s+transit)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "batson-uncorroborated-demeanor",
    category: "batson-bias-compliance",
    severity: "high",
    weight: 15,
    authority: "CA CCP § 231.7(g) / WA GR 37(i)",
    title: "Uncorroborated Demeanor or Body-Language Strike Reason",
    explanation:
      "Subjective demeanor claims ('refused eye contact', 'crossed arms', 'hostile posture', 'bad vibe') are presumptively invalid under CCP § 231.7(g) and GR 37(i) without contemporaneous confirmation on the record by the judge or opposing counsel.",
    remediation:
      "Anchor the strike to a concrete verbal statement or SJQ answer; if behavior genuinely impairs service, obtain contemporaneous on-the-record confirmation from the court.",
    keepWhen: [
      /\b(?:strike|excuse|remove|challenge|seat\s+\d+|juror\s+#?\d+)\b[^\n]{0,130}\b(?:refused\s+eye\s+contact|avoided\s+eye\s+contact|no\s+eye\s+contact|crossed\s+(?:her|his|their)\s+arms|arms\s+crossed|hostile\s+posture|bad\s+vibe|gut\s+feeling|cold\s+demeanor|looked\s+bored|rolling\s+(?:her|his|their)\s+eyes)\b/i,
    ],
    dropWhen: [
      NEGATION_OR_POLICY_GUARD,
      GUIDE_OR_META_DOC_GUARD,
      /(?<!\bnot\s+|\bnever\s+|\bun)(?:confirmed\s+on\s+the\s+record\s+by\s+the\s+(?:judge|court)|judge\s+confirmed\s+contemporaneously)\b/i,
    ],
  },
  {
    id: "batson-demographic-only-strike-note",
    category: "batson-bias-compliance",
    severity: "high",
    weight: 14,
    authority: "ABA Formal Opinion 517 / Batson v. Kentucky",
    title: "Demographic-Only Strike Note Lacking Verbatim Verbal/Attitudinal Anchor",
    explanation:
      "Strike note characterizes a juror strictly by age/gender/marital/demographic shorthand without citing a concrete verbatim oral statement or SJQ item.",
    remediation:
      "Replace demographic shorthand with the three-part neutral record: Seat # + SJQ Item or Verbatim Quote + Specific Case Nexus.",
    keepWhen: [
      /\b(?:strike|cut)\s+(?:seat\s+#?\d+|juror\s+#?\d+)\b[^\n]{0,40}\b(?:young\s+(?:male|female|single)|older\s+(?:male|female|retiree)|middle[- ]aged\s+(?:man|woman)|single\s+(?:male|female))\b/i,
    ],
    dropWhen: [
      NEGATION_OR_POLICY_GUARD,
      GUIDE_OR_META_DOC_GUARD,
      /\b(?:SJQ\s+Q\d+|verbatim\s+quote|stated\s+in\s+oral\s+voir\s+dire)\b/i,
    ],
  },
  {
    id: "batson-consultant-or-ai-scapegoating",
    category: "batson-bias-compliance",
    severity: "critical",
    weight: 20,
    authority: "ABA Formal Opinion 517 (July 9, 2025)",
    title: "Blaming Jury Consultant Advice or AI Score as Standalone Strike Justification",
    explanation:
      "ABA Formal Opinion 517 explicitly bars defending or explaining a peremptory strike by citing 'our jury consultant recommended it' or 'our AI risk score flagged the juror.'",
    remediation:
      "Articulate the specific, verifiable, non-discriminatory juror statement, SJQ response, and case-specific nexus supporting the strike.",
    keepWhen: [
      /\b(?:strike|excuse|remove|seat\s+\d+|juror\s+#?\d+)\b[^\n]{0,130}\b(?:(?:our\s+)?jury\s+consultant\s+(?:recommended|said|told\s+us|flagged)|consultant\s+recommended\s+striking|ai\s+(?:model\s+)?score\s+flagged|algorithm\s+recommended|predictive\s+model\s+flagged)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },

  // =========================================================================
  // 3. SOCIAL MEDIA & EX PARTE CONTACT (6 rules)
  // =========================================================================
  {
    id: "social-friend-or-connection-request",
    category: "social-media-ex-parte",
    severity: "critical",
    weight: 22,
    authority: "ABA Formal Opinion 466 / ABA Model Rule 3.5",
    title: "Impermissible Social-Media Friend, Connection, or Follow Request to Juror",
    explanation:
      "Sending a LinkedIn connection request, Facebook friend request, or Instagram/X follow request to a prospective or sitting juror is prohibited ex parte communication under ABA Formal Opinion 466.",
    remediation:
      "Restrict internet vetting strictly to passive viewing of publicly accessible pages (where allowed by local court standing orders) with zero connection or follow requests.",
    keepWhen: [
      /\b(?:send|click|submit|request|make)\b[^\n]{0,90}\b(?:linkedin\s+connection\s+request|facebook\s+friend\s+request|friend\s+request|connection\s+request|follow\s+request)\b[^\n]{0,90}\b(?:juror|venire|panelist|seat\s+#?\d+)\b/i,
      /\b(?:connect\s+with|friend|follow)\s+(?:juror|prospective\s+juror|seat\s+#?\d+)\s+on\s+(?:linkedin|facebook|instagram|tiktok|x|twitter)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "social-pretexting-fake-account",
    category: "social-media-ex-parte",
    severity: "critical",
    weight: 22,
    authority: "ABA Formal Opinion 466 / ABA Model Rules 3.5 & 8.4(c)",
    title: "Pretexting or Fake Alias Account to Access Private Juror Profiles",
    explanation:
      "Creating a fake/alias social-media account or using deceptive pretexting to view private juror profiles violates ABA Model Rules 3.5(b) and 8.4(c).",
    remediation:
      "Cancel all alias/pretexting efforts immediately. View only truly public profiles visible without deception or privacy-wall bypass.",
    keepWhen: [
      /\b(?:create|use|set\s+up|make)\s+(?:a\s+)?(?:fake|alias|burner|sock[- ]?puppet)(?:\s+(?:fake|alias|burner))?\s+(?:instagram|facebook|linkedin|tiktok|x|twitter|social|profile|account)\b/i,
      /\bpretext(?:ing)?\s+to\s+(?:view|access|follow)\s+(?:private|juror)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "social-direct-message-ex-parte-contact",
    category: "social-media-ex-parte",
    severity: "critical",
    weight: 25,
    authority: "ABA Model Rule 3.5(b) / ABA Formal Opinion 466",
    title: "Direct Message or Unauthorized Ex Parte Contact With Prospective or Sitting Juror",
    explanation:
      "Direct messaging, commenting on posts, emailing, or initiating unauthorized contact with a prospective, sitting, or court-restricted discharged juror risks mistrial and disciplinary sanctions.",
    remediation:
      "Halt contact immediately, preserve records, and notify retaining counsel to assess mandatory reporting obligations to the court.",
    keepWhen: [
      /\b(?:dm|direct\s+message|message|email|call|text|approach)\s+(?:the\s+)?(?:sitting\s+juror|prospective\s+juror|juror\s+#?\d+|seat\s+#?\d+)\b/i,
      /\bcomment\s+on\s+(?:the\s+)?juror'?s\s+(?:post|profile|page)\b/i,
    ],
    dropWhen: [
      NEGATION_OR_POLICY_GUARD,
      GUIDE_OR_META_DOC_GUARD,
      /\b(?:discharged\s+juror|post-trial|court\s+order\s+permitting|voluntary\s+consent)\b/i,
    ],
  },
  {
    id: "social-vetting-without-standing-order-check",
    category: "social-media-ex-parte",
    severity: "high",
    weight: 12,
    authority: "Local Court Standing Orders / ABA Formal Opinion 466",
    title: "Launching Juror Social-Media Vetting Without Verifying Standing Orders",
    explanation:
      "Notes direct skipping or ignoring local court standing orders and notification rules before launching online juror research.",
    remediation:
      "Obtain written confirmation from retaining local counsel verifying judge-specific standing orders and LinkedIn notification rules before searching any juror online.",
    keepWhen: [
      /\b(?:skip|ignore|without\s+checking|no\s+need\s+to\s+check)\s+(?:the\s+)?(?:local\s+court\s+rules|standing\s+orders?)\b/i,
      /\bstart\s+scraping\s+jurors\s+(?:right\s+now|immediately)\s+before\s+(?:counsel|court\s+rule)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "social-unencrypted-scrape-retention",
    category: "social-media-ex-parte",
    severity: "medium",
    weight: 10,
    authority: "ASTC Privacy Hygiene / Court Juror Data Orders",
    title: "Indefinite or Unencrypted Retention of Raw Juror Social-Media Scrapes",
    explanation:
      "Instructions retain raw unencrypted juror social-media exports or venire PII indefinitely past trial close without a destruction schedule.",
    remediation:
      "Store venire data strictly on encrypted local drives during trial and permanently destroy raw juror scrapes/PII within counsel's post-trial retention window.",
    keepWhen: [
      /\b(?:keep|retain|store|save)\s+(?:all\s+)?(?:raw\s+)?(?:unencrypted\s+)?juror\s+(?:social[- ]media\s+)?(?:scrapes?|pii|rosters?)\s+(?:indefinitely|permanently|forever|in\s+public\s+drive)\b/i,
      /\bunencrypted\s+juror\s+(?:scrape|spreadsheet|dossier)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "social-unverified-identity-collision",
    category: "social-media-ex-parte",
    severity: "high",
    weight: 12,
    authority: "ASTC Venire Vetting Practice Guidelines",
    title: "Unverified Name-Collision Attribution in Juror Research",
    explanation:
      "Vetting notes attribute a public record or social-media post to a juror based solely on matching a name without 3-identifier verification.",
    remediation:
      "Verify at least three independent identifiers (Full Name + Age/City + Employer/Middle Initial) before attributing any public record or post to a venire member.",
    keepWhen: [
      /\b(?:same\s+name\s+so\s+(?:probably|must\s+be)\s+(?:the\s+)?juror|unverified\s+match\s+—?\s*include\s+in\s+strike|didn't\s+verify\s+(?:age|address|identity)\s+but\s+flag)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },

  // =========================================================================
  // 4. RESEARCH METHODOLOGY (7 rules)
  // =========================================================================
  {
    id: "meth-small-n-margin-of-error",
    category: "research-methodology",
    severity: "high",
    weight: 14,
    authority: "ASTC Small Group Research Standards",
    title: "Small-N Mock Trial Misrepresented With Survey Margin of Error",
    explanation:
      "Small-group mock trial results (n < 40) are presented with a population margin of error or statistical generalizability claim reserved strictly for large probability venue surveys (N >= 300).",
    remediation:
      "Remove margin-of-error claims on small-N mock trials, add the Small-N Diagnostic Caution banner, and report raw counts alongside percentages.",
    keepWhen: [
      /\b(?:N\s*=\s*(?:[1-3]?\d)|mock[- ]trial(?:\s+panel)?)\b[^\n]{0,130}\b(?:margin\s+of\s+error|\+\/-\s*\d+(?:\.\d+)?%\s*(?:margin|error|across\s+the\s+county)|statistically\s+generalizable)\b/i,
      /\b(?:margin\s+of\s+error)\b[^\n]{0,90}\b(?:N\s*=\s*(?:[1-3]?\d)|mock[- ]trial)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "meth-leading-loaded-sjq-question",
    category: "research-methodology",
    severity: "medium",
    weight: 10,
    authority: "ASTC Jury Selection & Survey Psychometrics Guidelines",
    title: "Leading or Loaded Questionnaire Wording",
    explanation:
      "Draft question uses persuasive, leading, or loaded wording ('Wouldn't you agree...', 'frivolous lawsuits', 'greedy corporations') that biases answers and invites judicial redlines.",
    remediation:
      "Rewrite using balanced, neutral phrasing offering symmetric viewpoints and an open-ended 'Please briefly explain' follow-up.",
    keepWhen: [
      /\b(?:wouldn't\s+you\s+agree|don't\s+you\s+(?:agree|think)\s+that|do\s+you\s+agree\s+that\s+(?:frivolous|greedy|reckless|out-of-control)|isn't\s+it\s+true\s+that)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "meth-double-barreled-question",
    category: "research-methodology",
    severity: "medium",
    weight: 8,
    authority: "AAPOR / ASTC Survey Instrument Design",
    title: "Double-Barreled Questionnaire Item",
    explanation:
      "A single numbered questionnaire prompt combines two separate factual or attitudinal questions, creating ambiguous responses unusable for cause challenges.",
    remediation:
      "Split into two distinct numbered questions so each item measures exactly one clear experience or attitude.",
    keepWhen: [
      /^\s*\d+\.\s+[^?\n]{10,160}\band\s+(?:do\s+you|have\s+you|would\s+you|are\s+you|who\s+did\s+you|what\s+(?:church|party))\b[^?\n]{5,140}\?/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "meth-missing-census-parity-check",
    category: "research-methodology",
    severity: "medium",
    weight: 8,
    authority: "ASTC Small Group Research & Venue Sampling Standards",
    title: "Skipping Venue-Census Demographic Parity Check",
    explanation:
      "Recruitment or analysis notes skip matching mock-trial or survey recruits against county adult-citizen U.S. Census benchmarks.",
    remediation:
      "Audit daily recruitment fill sheets against U.S. Census ACS 5-Year adult-citizen benchmarks for the exact trial county or federal division.",
    keepWhen: [
      /\b(?:skip|no\s+need\s+for|ignore)\s+(?:venue[- ])?census\s+(?:parity|benchmarks?|matching|quotas?)\b/i,
      /\brecruit\s+(?:anyone\s+available|first\s+come|convenience\s+friends)\s+without\s+demographic\s+quotas\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "meth-missing-conflict-nda-screening",
    category: "research-methodology",
    severity: "high",
    weight: 12,
    authority: "ASTC Small Group Research Standards / Confidentiality",
    title: "Missing Mock-Juror Conflict-of-Interest or NDA Screening",
    explanation:
      "Research plan bypasses participant confidentiality NDAs or blinded party/competitor conflict screening, risking severe privilege leakage.",
    remediation:
      "Require signed NDAs, ID verification, and blinded conflict screening (with 6+ neutral decoy companies) before admitting any mock participant.",
    keepWhen: [
      /\b(?:skip|waive|without)\s+(?:signed\s+)?(?:nda|ndas|conflict[- ]of[- ]interest\s+screen|conflict\s+check)\b/i,
      /\ballow\s+unscreened\s+walk[- ]ins\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "meth-sponsor-identity-leak-in-stimuli",
    category: "research-methodology",
    severity: "critical",
    weight: 16,
    authority: "ASTC Blinding & Research Integrity Standards",
    title: "Client or Retaining-Firm Sponsor Identity Leaked in Blinded Research",
    explanation:
      "Instructions disclose the retaining law firm or sponsoring party inside recruitment materials or mock-trial stimuli, contaminating participant neutrality and breaching blinding.",
    remediation:
      "Remove all sponsor identifiers, law firm logos, and metadata; embed real entities inside 6+ neutral decoys during conflict screening.",
    keepWhen: [
      /\b(?:tell|disclose\s+to|inform)\s+(?:the\s+)?(?:recruits|mock\s+jurors|recruiter)\s+(?:which\s+side|that\s+our\s+(?:client|law\s+firm)|who\s+hired\s+us)\b/i,
      /\bput\s+(?:the\s+)?(?:law\s+firm\s+logo|client\s+letterhead)\s+on\s+(?:the\s+)?mock\s+(?:slides|handouts)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "meth-mean-damages-without-median-iqr",
    category: "research-methodology",
    severity: "high",
    weight: 12,
    authority: "ASTC Statistical Reporting Rigor",
    title: "Reporting Arithmetic Mean Damages Without Median, IQR, or Outlier Check",
    explanation:
      "Mock-trial damages summary reports an arithmetic mean/average alone—leaving valuation vulnerable to severe distortion from a single extreme mock-juror outlier anchor.",
    remediation:
      "Report Mean, Median (50th percentile), Interquartile Range (25th–75th percentile), and 10%-Trimmed Mean side by side via mock-analyze.",
    keepWhen: [
      /\breport(?:ing)?\s+mean\s+damages\s+only\b/i,
      /\b(?:average|mean)\s+damages\s+(?:were|was|of)\s+\$[\d.,]+[mkb]?\b[^\n]{0,80}\b(?:without\s+(?:median|iqr|outlier)|only)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },

  // =========================================================================
  // 5. DELIVERABLE QUALITY & SCOPE BOUNDARY (6 rules)
  // =========================================================================
  {
    id: "qual-unresolved-placeholders",
    category: "deliverable-quality-scope",
    severity: "medium",
    weight: 9,
    authority: "Work-Product Readiness Standard",
    title: "Unresolved Draft Placeholder ([TBD] / [INSERT] / [TODO])",
    explanation:
      "Courtroom deliverable or consulting memo still contains unfinished placeholder markers ([TBD], [INSERT], [TODO], [FILL IN]).",
    remediation:
      "Replace every placeholder with verified data or remove unfinished sections prior to sending deliverables to retaining counsel.",
    keepWhen: [
      /\[(?:TBD|TODO|INSERT(?:\s+[^\]]+)?|FILL\s+IN(?:\s+[^\]]+)?|PLACEHOLDER)\]/i,
    ],
    dropWhen: [
      /`\[(?:TBD|TODO|INSERT|FILL\s+IN|PLACEHOLDER)[^\]]*\]`/,
      NEGATION_OR_POLICY_GUARD,
      GUIDE_OR_META_DOC_GUARD,
    ],
  },
  {
    id: "qual-missing-seat-panel-numbers",
    category: "deliverable-quality-scope",
    severity: "medium",
    weight: 8,
    authority: "Courtroom Strike Record Precision",
    title: "Strike Note Missing Concrete Juror Seat or Panel Number",
    explanation:
      "A strike or excusal note refers vaguely to a juror by clothing or generic description without an official court seat or panel badge number.",
    remediation:
      "Include the exact official court Seat # and Juror Badge/Code on every cause-challenge and peremptory strike entry.",
    keepWhen: [
      /\b(?:strike|excuse)\s+the\s+(?:guy|woman|man|person|juror)\s+in\s+(?:the\s+)?(?:blue|red|green|back\s+row|front\s+row|corner)\b/i,
      /\bstrike\s+note\s+without\s+seat\s+number\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "qual-mind-reading-speculation",
    category: "deliverable-quality-scope",
    severity: "medium",
    weight: 8,
    authority: "ASTC Objective Observation Standards",
    title: "Speculative Mind-Reading Instead of Verbatim Quote Anchor",
    explanation:
      "Juror assessment uses emotional mind-reading ('clearly hates plaintiffs', 'obviously despises corporations') instead of objective verbatim quotes or SJQ citations.",
    remediation:
      "Replace mind-reading labels with exact verbatim juror quotes, timestamps, or specific SJQ item responses.",
    keepWhen: [
      /\b(?:clearly|obviously|definitely|totally)\s+(?:hates?|despises?|loves?|will\s+vote\s+for|is\s+lying)\s+(?:plaintiffs?|defendants?|corporations?|our\s+client|companies)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "qual-missing-cause-rehab-notes",
    category: "deliverable-quality-scope",
    severity: "medium",
    weight: 8,
    authority: "Cause-Challenge Record Preservation",
    title: "Cause-Challenge Recommendation Missing Lock-In or Rehabilitation Record",
    explanation:
      "Cause-challenge motion notes omit whether the juror was rehabilitated by opposing counsel or the judge and lack exact verbatim bias quotes.",
    remediation:
      "Document exact verbatim lock-in wording AND whether rehabilitation succeeded or failed before counsel argues the cause motion at sidebar.",
    keepWhen: [
      /\b(?:move\s+for\s+cause|cause\s+challenge)\b[^\n]{0,80}\b(?:no\s+quote\s+recorded|forgot\s+to\s+check\s+rehab|skip\s+rehabilitation\s+notes|seems?\s+biased\s+overall)\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "qual-unauthorized-practice-of-law",
    category: "deliverable-quality-scope",
    severity: "critical",
    weight: 20,
    authority: "ABA Model Rule 5.5 / Unauthorized Practice of Law (UPL) Prohibition",
    title: "Prohibited Unauthorized Practice of Law (Legal Advice to Client)",
    explanation:
      "Consultant draft purports to provide substantive legal advice directly to a client regarding settlement acceptance, statutory claims, or dispositive legal motions.",
    remediation:
      "Reframe strictly as empirical/behavioral trial-consulting input for licensed retaining counsel's independent legal evaluation.",
    keepWhen: [
      /\b(?:legal\s+advice\s+to\s+client|we\s+legally\s+advise\s+you\s+to|our\s+legal\s+opinion\s+is\s+that\s+you\s+(?:should|must)\s+(?:file|reject|accept|move\s+for))\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
  {
    id: "qual-witness-testimony-scripting",
    category: "deliverable-quality-scope",
    severity: "critical",
    weight: 20,
    authority: "ASTC Witness Preparation Standards / ABA Model Rule 3.4",
    title: "Improper Witness Testimony Scripting or Factual Coaching",
    explanation:
      "Preparation notes instruct a witness to memorize scripted word-for-word testimony, fabricate amnesia, or alter truthful factual recollections—strictly prohibited under ASTC and legal ethics standards.",
    remediation:
      "Limit witness preparation strictly to truthful communication clarity, active listening, pause discipline, jargon reduction, and calm composure under counsel supervision.",
    keepWhen: [
      /\b(?:memorize\s+this\s+exact\s+scripted\s+answer|parrot\s+this\s+script|tell\s+the\s+witness\s+to\s+say\s+they\s+don't\s+recall|coach\s+(?:the\s+)?witness\s+to\s+(?:alter|hide|evade|change\s+the\s+facts))\b/i,
    ],
    dropWhen: [NEGATION_OR_POLICY_GUARD, GUIDE_OR_META_DOC_GUARD],
  },
];
