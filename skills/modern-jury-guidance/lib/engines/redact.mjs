                                                 
import { parseCsv } from "../utils/csv.mjs";

export const REDACTION_HEADER = "PRIVILEGE_WORK_PRODUCT_CHECK: REDACTED";

const NON_NAME_WORDS = new Set([
  "Seat", "Panel", "Number", "Code", "Profile", "Instructions", "Questionnaire",
  "Selection", "Notes", "Note", "Summary", "Bias", "Risk", "Cluster", "Research",
  "Vetting", "Contact", "Service", "Pool", "Box", "List", "Roster", "Name",
  "Address", "Email", "Phone", "Feedback", "Language", "Quote", "Statement",
  "Demeanor", "Synthetic", "Placeholder", "Demo", "Sample", "Unknown", "Member",
  "Members", "Entering", "Active", "Alternate", "Alternates", "Cause", "Strike",
  "Plaintiff", "Defense", "Keep", "Watch", "Excused", "Struck", "Proposed",
  "Trial", "Court", "Judge", "Counsel", "Attorney", "Witness", "Expert",
  "Mock", "Prospective", "Sitting", "Discharged", "Panelist", "Participant",
  "Juror", "Jurors", "Venire", "Federal", "State", "County", "Civil", "Criminal",
]);

const CANONICAL_APPELLATE_RX =
  /\b(?:Batson v\. Kentucky|J\.E\.B\. v\. Alabama|United States v\. Kovel|Hickman v\. Taylor|Edmonson v\. Leesville|Miller-El v\.)\b/i;

// Matches realistic first/last name tokens including O'Connor, McDonald, Jenkins-Miller, De La Cruz
const NAME_PART = "(?:(?:O'|Mc|Mac|De|La|Van|Von|St\\.?\\s*)?[A-Z][a-z]{1,20}(?:-[A-Z][a-z]{1,20})?)";
const FULL_NAME_RX_STR = `(${NAME_PART}(?:\\s+[A-Z]\\.)?(?:\\s+${NAME_PART}){1,2})`;

const LABELED_JUROR_NAME_RX = new RegExp(
  `\\b((?:Mock\\s+Juror|Prospective\\s+Juror|Sitting\\s+Juror|Juror\\s+Name|Participant\\s+Name|Juror|Participant|Panelist|Seat)(?:\\s*#?\\d{1,3})?(?:\\s*[:\\u2014\\u2013-]\\s*|\\s+))${FULL_NAME_RX_STR}\\b`,
  "g"
);

const NAME_FIELD_RX = new RegExp(
  `\\b((?:Full\\s+Name|Name)\\s*[:\\u2014\\u2013-]\\s*)${FULL_NAME_RX_STR}\\b`,
  "g"
);

const CSV_NAME_COLUMN_NAMES = new Set([
  "name",
  "juror_name",
  "full_name",
  "participant_name",
  "panelist_name",
  "venire_name",
]);

function isLikelyPersonName(candidate        )          {
  const tokens = candidate.trim().split(/\s+/).filter(Boolean);
  if (tokens.length < 2) return false;
  for (const tok of tokens) {
    const bare = tok.replace(/\.$/, "");
    if (bare.length === 1 && /^[A-Z]$/.test(bare)) continue; // middle initial
    for (const part of bare.split(/[-']/)) {
      if (NON_NAME_WORDS.has(part)) return false;
    }
  }
  return true;
}

export function redactForAi(rawInput        )                {
  const counts = {
    jurorNames: 0,
    ssns: 0,
    dobs: 0,
    addresses: 0,
    phones: 0,
    emails: 0,
    socialHandles: 0,
    dockets: 0,
  };

  let text = rawInput.replace(/\r\n/g, "\n");
  const nameToPlaceholder = new Map                ();
  const jurorMap                                                = [];

  const getOrAssignJuror = (fullName        )         => {
    const key = fullName.trim().replace(/\s+/g, " ").toLowerCase();
    const existing = nameToPlaceholder.get(key);
    if (existing) return existing;
    const num = String(nameToPlaceholder.size + 1).padStart(2, "0");
    const placeholder = `[JUROR-${num}]`;
    nameToPlaceholder.set(key, placeholder);
    jurorMap.push({ placeholder, label: `Redacted Person #${num}` });
    return placeholder;
  };

  // 1a. Detect CSV name columns if input is a structured CSV with a name column
  const firstLine = text.split("\n")[0] ?? "";
  if (firstLine.includes(",")) {
    const parsed = parseCsv(text);
    const nameHeaders = parsed.headers.filter((h) =>
      CSV_NAME_COLUMN_NAMES.has(h.trim().toLowerCase().replace(/\s+/g, "_"))
    );
    if (nameHeaders.length > 0 && parsed.rows.length > 0) {
      for (const row of parsed.rows) {
        for (const nh of nameHeaders) {
          const val = (row[nh] ?? "").trim();
          if (val && isLikelyPersonName(val)) {
            getOrAssignJuror(val);
          }
        }
      }
    }
  }

  // 1b. Labeled Juror / Mock Juror / Participant / Panelist / Seat full names
  // Supports labeled formats including numbered colon/dash forms and apostrophe/hyphenated surnames
  text = text.replace(
    LABELED_JUROR_NAME_RX,
    (full, prefix        , candidateName        ) => {
      if (!isLikelyPersonName(candidateName)) {
        return full;
      }
      counts.jurorNames += 1;
      const placeholder = getOrAssignJuror(candidateName);
      return `${prefix}${placeholder}`;
    }
  );

  // 1c. Explicit "Name: First Last" / "Full Name: First Last" labels
  text = text.replace(
    NAME_FIELD_RX,
    (full, prefix        , candidateName        ) => {
      if (!isLikelyPersonName(candidateName)) {
        return full;
      }
      counts.jurorNames += 1;
      const placeholder = getOrAssignJuror(candidateName);
      return `${prefix}${placeholder}`;
    }
  );

  // 1d. Replace any subsequent standalone mentions of already-identified juror names (longest first)
  const sortedNames = [...nameToPlaceholder.entries()].sort((a, b) => b[0].length - a[0].length);
  for (const [lowerName, placeholder] of sortedNames) {
    const escaped = lowerName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const rx = new RegExp(`(?<![A-Za-z0-9])${escaped}(?![A-Za-z0-9])`, "gi");
    text = text.replace(rx, () => {
      counts.jurorNames += 1;
      return placeholder;
    });
  }

  // 2. SSNs (NNN-NN-NNNN and labeled space-separated SSN: NNN NN NNNN)
  text = text.replace(/\b\d{3}-\d{2}-\d{4}\b/g, () => {
    counts.ssns += 1;
    return "[SSN-REDACTED]";
  });
  text = text.replace(
    /\b(SSN|Social\s+Security(?:\s+Number)?)(\s*[:#-]?\s*)\d{3}\s\d{2}\s\d{4}\b/gi,
    (_m, label        , sep        ) => {
      counts.ssns += 1;
      return `${label}${sep}[SSN-REDACTED]`;
    }
  );

  // 3. DOBs (numeric or written month dates following DOB / Date of Birth / Born)
  text = text.replace(
    /\b(DOB|Date\s+of\s+Birth|Born)(\s*[:#-]?\s*)(?:\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|\d{4}-\d{2}-\d{2}|(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.?\s+\d{1,2},?\s+\d{4}|\d{1,2}\s+(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.?\s+\d{4})/gi,
    (_m, label        , sep        ) => {
      counts.dobs += 1;
      return `${label}${sep}[DOB-REDACTED]`;
    }
  );

  // 4. Home street addresses (with or without trailing period on St/Ave/Rd/Blvd, optional Apt/Unit, optional City, ST ZIP)
  text = text.replace(
    /\b\d{2,5}\s+[A-Z][a-zA-Z]+(?:\s+[A-Z][a-zA-Z]+){0,3}\s+(?:Street|St\.?|Avenue|Ave\.?|Road|Rd\.?|Boulevard|Blvd\.?|Terrace|Ter\.?|Lane|Ln\.?|Drive|Dr\.?|Court|Ct\.?|Way|Place|Pl\.?|Parkway|Pkwy\.?|Circle|Cir\.?|Trail|Trl\.?)(?![A-Za-z])(?:\s*(?:Apt\.?|Unit|Suite|Ste\.?|#)\s*[A-Za-z0-9-]+)?(?:,\s*[A-Z][a-zA-Z.\s]{1,30},?\s+[A-Z]{2}(?:\s+\d{5}(?:-\d{4})?)?)?/g,
    () => {
      counts.addresses += 1;
      return "[ADDRESS-REDACTED]";
    }
  );

  // 4b. Personal OS user directory paths (Windows C:\Users\..., macOS /Users/..., Linux /home/...)
  text = text.replace(
    /(?:[A-Za-z]:\\Users\\[A-Za-z0-9._-]+\\[^\s,;"')]*|\/Users\/[A-Za-z0-9._-]+\/[^\s,;"')]*|\/home\/[A-Za-z0-9._-]+\/[^\s,;"')]*)/g,
    () => {
      counts.addresses += 1;
      return "[PATH-REDACTED]";
    }
  );

  // 5. Email addresses (before social handles so user@domain doesn't split on @domain)
  text = text.replace(
    /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
    () => {
      counts.emails += 1;
      return "[EMAIL-REDACTED]";
    }
  );

  // 6. Phone numbers (dash, dot, parenthesized, or space separated)
  text = text.replace(
    /(?:\+1[-.\s]?)?(?:\(\d{3}\)[-.\s]*|\b\d{3}[-.\s])\d{3}[-.\s]\d{4}\b/g,
    () => {
      counts.phones += 1;
      return "[PHONE-REDACTED]";
    }
  );

  // 7. Social media handles (@username)
  text = text.replace(/(^|[\s(])@[A-Za-z0-9_]{3,30}\b/g, (_m, lead        ) => {
    counts.socialHandles += 1;
    return `${lead}[SOCIAL-HANDLE-REDACTED]`;
  });

  // 8. Court docket / case numbers (prefixed or standalone federal division format like 2:26-cv-00419) & litigant matter captions
  text = text.replace(
    /\b((?:Case|Docket|Civil\s+Action|Action)(?:\s+No\.?)?\s*[:#]?\s*)(?:[A-Z0-9]{1,4}[-:])?\d{2,4}[-:](?:CV|CR|CIV|MC|BK)[-\dA-Z]+\b/gi,
    (_m, prefix        ) => {
      counts.dockets += 1;
      return `${prefix}[DOCKET-REDACTED]`;
    }
  );
  text = text.replace(
    /\b\d{1,2}:\d{2}-(?:cv|cr|civ|mc|bk|mj)-\d{3,7}(?:-[A-Za-z0-9]+)?\b/gi,
    () => {
      counts.dockets += 1;
      return "[DOCKET-REDACTED]";
    }
  );

  text = text.replace(
    /\b((?:Matter|Caption|Case\s+Name|Case|Re)\s*:\s*)([A-Z][A-Za-z0-9&.'\s]{1,40}\s+v\.\s+[A-Z][A-Za-z0-9&.'\s]{1,40}?)(?=[,.;)\n]|$)/g,
    (full, prefix        , caption        ) => {
      if (CANONICAL_APPELLATE_RX.test(caption)) {
        return full;
      }
      counts.dockets += 1;
      return `${prefix}[CASE-CAPTION-REDACTED]`;
    }
  );

  // Stamp header cleanly if not already present
  const trimmed = text.trimStart();
  const hasHeader = trimmed.startsWith(REDACTION_HEADER);
  const scrubbedText = hasHeader
    ? text
    : `${REDACTION_HEADER}\n\n${text}`;

  const totalRedactions =
    counts.jurorNames +
    counts.ssns +
    counts.dobs +
    counts.addresses +
    counts.phones +
    counts.emails +
    counts.socialHandles +
    counts.dockets;

  return {
    totalRedactions,
    counts,
    jurorMap,
    scrubbedText,
  };
}
