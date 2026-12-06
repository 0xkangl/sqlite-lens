import type { EditorView } from "@codemirror/view";
import type { Diagnostic } from "@codemirror/lint";
function formatMessage(msg: string): string {
  const m = msg.match(/but\s+"([^"]*)"\s+found/);
  if (m) return `Unexpected token: ${m[1]}`;
  return "Syntax error";
}

export function createSqlLintSource() {
  return async function sqlLint(view: EditorView): Promise<Diagnostic[]> {
    const doc = view.state.doc;
    const input = doc.toString();
    if (!input.trim()) return [];

    let Parser: typeof import("node-sql-parser/build/sqlite.js").Parser;
    try {
      Parser = (await import("node-sql-parser/build/sqlite.js")).Parser;
    } catch {
      return [];
    }

    const diagnostics: Diagnostic[] = [];
    const sqls = input.split(";").filter((s) => s.trim());
    let offset = 0;

    for (const part of sqls) {
      const stmt = part.trimStart();
      const leading = part.indexOf(stmt);
      const stmtOffset = offset + leading;

      try {
        const parser = new Parser();
        parser.astify(stmt, { database: "SQLite" });
      } catch (e: any) {
        const loc = e.location?.start;
        const from = loc ? Math.min(stmtOffset + loc.offset - 1, doc.length) : stmtOffset;
        const to = Math.min(from + 1, doc.length);
        diagnostics.push({
          from,
          to,
          severity: "error",
          message: formatMessage(e.message),
        });
      }

      offset += part.length + 1;
    }

    return diagnostics;
  };
}
