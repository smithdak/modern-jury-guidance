export type Severity = "critical" | "high" | "medium" | "low";

export type RuleCategory =
  | "privilege-confidentiality"
  | "batson-bias-compliance"
  | "social-media-ex-parte"
  | "research-methodology"
  | "deliverable-quality-scope";

export type LetterGrade =
  | "A+"
  | "A"
  | "A-"
  | "B+"
  | "B"
  | "B-"
  | "C+"
  | "C"
  | "C-"
  | "D"
  | "F";

export interface MjgConfig {
  telemetry: boolean;
  jurisdiction: string;
  practiceArea: string;
  strictBatsonRegimes: string[];
  scan: {
    ignorePaths: string[];
  };
}

export interface GuideFrontmatter {
  name: string;
  description: string;
  category: string;
  "guide-type": string;
  "case-phases": string[];
  standards: string[];
  tools: string[];
  experimentalGuide: boolean;
  "last-verified": string;
}

export interface ParsedGuide {
  id: string;
  filePath: string;
  relativePath: string;
  frontmatter: GuideFrontmatter;
  title: string;
  body: string;
  rawContent: string;
  guideRefs: string[];
  headings: Array<{ level: number; text: string; slug: string }>;
}

export interface ComplianceRule {
  id: string;
  category: RuleCategory;
  severity: Severity;
  weight: number;
  authority: string;
  title: string;
  explanation: string;
  remediation: string;
  keepWhen: RegExp[];
  dropWhen: RegExp[];
  documentOnlyIfNo?: RegExp[];
  documentRequiredIf?: RegExp[];
  appliesToMarkdownDoc?: boolean;
}

export interface ScanFinding {
  ruleId: string;
  category: RuleCategory;
  severity: Severity;
  weight: number;
  authority: string;
  title: string;
  explanation: string;
  remediation: string;
  file: string;
  line: number;
  excerpt: string;
}

export interface ScanReport {
  scannedFiles: number;
  findings: ScanFinding[];
  score: number;
  grade: LetterGrade;
  summaryByCategory: Record<RuleCategory, number>;
  summaryBySeverity: Record<Severity, number>;
}

export interface RedactSummary {
  totalRedactions: number;
  counts: {
    jurorNames: number;
    ssns: number;
    dobs: number;
    addresses: number;
    phones: number;
    emails: number;
    socialHandles: number;
    dockets: number;
  };
  jurorMap: Array<{ placeholder: string; label: string }>;
  scrubbedText: string;
}

export interface DamagesStats {
  count: number;
  mean: number;
  median: number;
  q1: number;
  q3: number;
  iqr: number;
  trimmedMean10: number;
  min: number;
  max: number;
  upperFence: number;
  outlierValues: Array<{ jurorId: string; amount: number }>;
  meanMedianRatio: number;
  skewFlagged: boolean;
}

export interface PredictorCrosstab {
  column: string;
  rows: Array<{
    value: string;
    plaintiffCount: number;
    defenseCount: number;
    total: number;
    plaintiffPct: number;
  }>;
  chiSquare: number;
  df: number;
  pValue: number;
  cramersV: number;
  effectLabel: string;
  plainEnglish: string;
  sparseCellWarning: boolean;
}

export interface MockAnalysisResult {
  totalJurors: number;
  plaintiffCount: number;
  defenseCount: number;
  undecidedCount: number;
  plaintiffPct: number;
  defensePct: number;
  smallNCaution: boolean;
  smallNBanner: string;
  panels: Array<{
    panel: string;
    total: number;
    plaintiff: number;
    defense: number;
    plaintiffPct: number;
    medianPlaintiffDamages: number;
  }>;
  conditionalDamages: DamagesStats;
  unconditionalDamages: DamagesStats;
  predictors: PredictorCrosstab[];
  riskClusters: Array<{
    cluster: string;
    jurorCount: number;
    plaintiffPct: number;
    summary: string;
  }>;
  themeCounts: Array<{ theme: string; count: number; pct: number }>;
  excludedDemographicColumns: string[];
  researchBrief: string;
}

export type VenireStatus = "active" | "cause" | "plaintiff-strike" | "defense-strike";

export interface VenireJuror {
  seat: number;
  jurorCode: string;
  displayLabel: string;
  occupation: string;
  sjqRiskScore: number;
  causeFlag: boolean;
  attitudinalSummary: string;
  verbatimQuote: string;
  status: VenireStatus;
  strikeReason: string;
}

export interface StrikeComplianceCheck {
  compliant: boolean;
  riskLevel: "pass" | "caution" | "violation";
  flags: Array<{
    code: string;
    authority: string;
    message: string;
    remediation: string;
  }>;
}

export interface VoirDireBoardState {
  boxSize: number;
  alternateCount: number;
  plaintiffPeremptoriesMax: number;
  defensePeremptoriesMax: number;
  plaintiffPeremptoriesUsed: number;
  defensePeremptoriesUsed: number;
  plaintiffPeremptoriesRemaining: number;
  defensePeremptoriesRemaining: number;
  plaintiffOverLimit: boolean;
  defenseOverLimit: boolean;
  causeExcusals: number;
  activeBox: VenireJuror[];
  alternates: VenireJuror[];
  nextInBoxQueue: VenireJuror[];
  excusedOrStruck: Array<VenireJuror & { compliance: StrikeComplianceCheck }>;
  complianceAlerts: Array<{
    seat: number;
    jurorCode: string;
    status: VenireStatus;
    strikeReason: string;
    compliance: StrikeComplianceCheck;
  }>;
}

export interface SjqAuditFinding {
  id: string;
  category: "leading" | "double-barreled" | "privacy-trap" | "missing-cause-probe" | "readability";
  severity: Severity;
  line: number;
  itemExcerpt: string;
  message: string;
  suggestion: string;
}

export interface SjqAuditResult {
  questionCount: number;
  wordCount: number;
  readabilityGrade: number;
  estimatedMinutes: number;
  hasCauseCommitmentProbe: boolean;
  hasPrivacyOptIn: boolean;
  score: number;
  grade: LetterGrade;
  findings: SjqAuditFinding[];
}

export interface SearchDocument {
  id: string;
  kind: "guide" | "standard" | "template";
  title: string;
  category: string;
  description: string;
  standards: string[];
  casePhases: string[];
  excerpt: string;
  length: number;
  tf: Record<string, number>;
  titleTf: Record<string, number>;
  tfidfNorm: number;
}

export interface HybridSearchIndex {
  schemaVersion: string;
  builtFromCount: number;
  avgDocLength: number;
  k1: number;
  b: number;
  rrfK: number;
  df: Record<string, number>;
  docs: SearchDocument[];
}

export interface SearchHit {
  id: string;
  kind: "guide" | "standard" | "template";
  title: string;
  category: string;
  description: string;
  standards: string[];
  score: number;
  bm25Rank: number | null;
  tfidfRank: number | null;
  excerpt: string;
}
