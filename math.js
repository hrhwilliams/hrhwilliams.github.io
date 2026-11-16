import katex from "katex";

// [open, close, display]. Order matters: "$$" must be tried before "$".
const DELIMITERS = [
  ["$$", "$$", true],
  ["\\[", "\\]", true],
  ["\\(", "\\)", false],
  ["$", "$", false],
];

// markdown-it rule: renders $…$, \(…\), $$…$$ and \[…\] with KaTeX at build time.
// It runs before markdown-it's escape rule, so \( and \[ reach KaTeX instead of becoming ( and [.
// Inline $ follows Pandoc's rules (no space just inside the $s, no digit right after the closing $),
// so "$5 and $10" stays plain text. Write \$ for a literal dollar sign.
export default function math(md) {
  md.inline.ruler.before("escape", "math", (state, silent) => {
    const { src, pos } = state;
    const found = DELIMITERS.find(([open]) => src.startsWith(open, pos));
    if (!found) return false;
    const [open, close, display] = found;
    const start = pos + open.length;
    let end = src.indexOf(close, start);
    if (open === "$") {
      if (/\s/.test(src[start] ?? " ")) return false;
      while (end !== -1 && (/\s/.test(src[end - 1]) || /\d/.test(src[end + 1] ?? ""))) {
        end = src.indexOf("$", end + 1);
      }
    }
    if (end === -1 || end === start) return false;
    if (!silent) {
      state.push("html_inline", "", 0).content = katex.renderToString(src.slice(start, end), {
        displayMode: display,
        throwOnError: true,
      });
    }
    state.pos = end + close.length;
    return true;
  });
}
