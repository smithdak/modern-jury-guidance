                            
                    
                                      
 

/**
 * Pure TypeScript RFC 4180 CSV parser supporting quoted commas, escaped "" quotes,
 * embedded newlines inside quoted fields, CRLF/LF line endings, and UTF-8 BOM.
 */
export function parseCsvMatrix(input        )             {
  const text = input.startsWith("\uFEFF") ? input.slice(1) : input;
  const rows             = [];
  let row           = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i] ;
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\r") {
      if (text[i + 1] === "\n") {
        i += 1;
      }
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => !(r.length === 1 && r[0] .trim() === ""));
}

export function parseCsv(input        )            {
  const matrix = parseCsvMatrix(input);
  if (matrix.length === 0) {
    return { headers: [], rows: [] };
  }

  const rawHeaders = matrix[0] .map((h) => h.trim());
  const rows                                = [];

  for (let i = 1; i < matrix.length; i += 1) {
    const values = matrix[i] ;
    const record                         = {};
    for (let c = 0; c < rawHeaders.length; c += 1) {
      const key = rawHeaders[c] ;
      record[key] = (values[c] ?? "").trim();
    }
    rows.push(record);
  }

  return { headers: rawHeaders, rows };
}

export function escapeCsvField(value        )         {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function stringifyCsv(headers          , rows                                                  )         {
  const lines           = [headers.map(escapeCsvField).join(",")];
  for (const row of rows) {
    const cols = headers.map((h) => escapeCsvField(String(row[h] ?? "")));
    lines.push(cols.join(","));
  }
  return `${lines.join("\n")}\n`;
}
