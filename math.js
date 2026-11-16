import katex from "katex";

// markdown-it rule: $inline$ and $$display$$ math, rendered by KaTeX at build time.
// Inline $ follows Pandoc's rules (no space just inside the $s, no digit right after the closing $),
// so "$5 and $10" stays plain text. Write \$ for a literal dollar sign.
export default function math(md) {
  md.inline.ruler.before("escape", "math", (state, silent) => {
    const { src, pos } = state;
    if (src[pos] !== "$") return false;
    const display = src.startsWith("$$", pos);
    const delim = display ? "$$" : "$";
    const start = pos + delim.length;
    let end = src.indexOf(delim, start);
    if (!display) {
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
    state.pos = end + delim.length;
    return true;
  });
}
