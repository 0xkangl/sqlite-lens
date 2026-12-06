import { formatDialect, sqlite } from "sql-formatter";
import { compressSql as compressSqlForDialect } from "../sqlformat/compress";

export function formatSql(sql: string): string {
  if (!sql.trim()) return "";
  return formatDialect(sql, {
    dialect: sqlite,
    keywordCase: "upper",
    indentStyle: "standard",
    tabWidth: 2,
    useTabs: false,
    linesBetweenQueries: 1,
  });
}

export function compressSql(sql: string): string {
  return compressSqlForDialect(sql, "sqlite");
}
