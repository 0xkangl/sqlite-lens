import { EditorView } from "@codemirror/view";
import type { Extension } from "@codemirror/state";
import { syntaxHighlighting, HighlightStyle } from "@codemirror/language";
import { tags } from "@lezer/highlight";

const sqlHighlight = HighlightStyle.define([
  { tag: tags.keyword, color: "var(--sql-keyword)", fontWeight: "600" },
  { tag: tags.definitionKeyword, color: "var(--sql-keyword)", fontWeight: "600" },
  { tag: tags.controlKeyword, color: "var(--sql-keyword)", fontWeight: "600" },
  { tag: tags.operatorKeyword, color: "var(--sql-keyword)", fontWeight: "600" },
  { tag: tags.string, color: "var(--sql-string)" },
  { tag: tags.special(tags.string), color: "var(--sql-string)" },
  { tag: tags.character, color: "var(--sql-string)" },
  { tag: tags.number, color: "var(--sql-number)" },
  { tag: tags.integer, color: "var(--sql-number)" },
  { tag: tags.float, color: "var(--sql-number)" },
  { tag: tags.bool, color: "var(--sql-keyword)" },
  { tag: tags.null, color: "var(--sql-keyword)", fontStyle: "italic" },
  { tag: tags.comment, color: "var(--sql-comment)", fontStyle: "italic" },
  { tag: tags.lineComment, color: "var(--sql-comment)", fontStyle: "italic" },
  { tag: tags.blockComment, color: "var(--sql-comment)", fontStyle: "italic" },
  { tag: tags.operator, color: "var(--sql-operator)" },
  { tag: tags.punctuation, color: "var(--sql-operator)" },
  { tag: tags.bracket, color: "var(--sql-operator)" },
  { tag: tags.paren, color: "var(--sql-operator)" },
  { tag: tags.variableName, color: "var(--sql-identifier)" },
  { tag: tags.special(tags.variableName), color: "var(--sql-identifier)" },
  { tag: tags.typeName, color: "var(--sql-type)" },
  { tag: tags.tagName, color: "var(--sql-type)" },
  { tag: tags.attributeName, color: "var(--sql-type)" },
  { tag: tags.attributeValue, color: "var(--sql-string)" },
  { tag: tags.separator, color: "var(--sql-operator)" },
  { tag: tags.meta, color: "var(--sql-comment)" },
]);

const sqlHighlightExt = syntaxHighlighting(sqlHighlight);

export function commonTheme(dark: boolean): Extension {
  return [
    EditorView.theme(
      {
        "&": {
          backgroundColor: "var(--bg-readout)",
          color: "var(--fg-primary)",
          height: "100%",
        },
        ".cm-content": {
          caretColor: "var(--signal-accent)",
          fontFamily: "var(--font-mono)",
          fontSize: "13px",
          lineHeight: "1.6",
          padding: "8px 0",
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: "var(--signal-accent)",
          borderLeftWidth: "2px",
        },
        "&.cm-focused .cm-selectionBackground, ::selection": {
          backgroundColor: "color-mix(in oklab, var(--signal-accent) 20%, transparent)",
        },
        ".cm-gutters": {
          backgroundColor: "var(--bg-plate)",
          color: "var(--fg-muted)",
          border: "none",
          borderRight: "1px solid var(--border-grid)",
          fontFamily: "var(--font-mono)",
          fontSize: "12px",
        },
        ".cm-activeLineGutter": {
          backgroundColor: "var(--bg-rail)",
          color: "var(--fg-primary)",
        },
        ".cm-activeLine": {
          backgroundColor: "color-mix(in oklab, var(--signal-accent) 6%, transparent)",
        },
        ".cm-matchingBracket, .cm-nonmatchingBracket": {
          outline: "1px solid var(--signal-accent)",
          backgroundColor: "transparent",
        },
        ".cm-tooltip": {
          backgroundColor: "var(--bg-plate)",
          color: "var(--fg-primary)",
          border: "1px solid var(--border-control)",
          borderRadius: "3px",
        },
        ".cm-tooltip.cm-tooltip-autocomplete > ul > li[aria-selected]": {
          backgroundColor: "color-mix(in oklab, var(--signal-accent) 14%, transparent)",
          color: "var(--fg-primary)",
        },
        ".cm-panels": {
          backgroundColor: "var(--bg-plate)",
          color: "var(--fg-primary)",
          borderColor: "var(--border-grid)",
        },
        ".cm-diagnostic": {
          borderLeft: "2px solid var(--status-err)",
          backgroundColor: "var(--bg-plate)",
          color: "var(--fg-primary)",
          padding: "4px 8px",
          fontSize: "12px",
        },
        ".cm-diagnostic-error": {
          borderLeftColor: "var(--status-err)",
        },
        ".cm-lintRange-error": {
          textDecoration: "underline wavy var(--status-err)",
        },
        ".cm-lintRange-warning": {
          textDecoration: "underline wavy var(--status-warn)",
        },
        ".cm-tooltip-lint": {
          borderRadius: "3px",
          border: "1px solid var(--border-control)",
        },
      },
      { dark },
    ),
    sqlHighlightExt,
  ];
}

export const lightTheme: Extension = commonTheme(false);
export const darkTheme: Extension = commonTheme(true);
