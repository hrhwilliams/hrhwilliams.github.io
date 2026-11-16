import assert from "node:assert/strict";
import { test } from "node:test";
import Eleventy from "@11ty/eleventy";

const pages = await new Eleventy().toJSON();
const post = pages.find((p) => p.url === "/posts/math/").content;

test("renders inline and display math at build time", () => {
  assert.match(post, /class="katex"/);
  assert.match(post, /class="katex-display"/);
  assert.doesNotMatch(post, /\$e\^/);
});

test("leaves dollar amounts alone", () => {
  assert.match(post, /costs \$5 and that costs \$10/);
});

test("adds the KaTeX and code stylesheets only on pages that need them", () => {
  const home = pages.find((p) => p.url === "/").content;
  assert.match(post, /katex\.min\.css/);
  assert.match(post, /code\.css/);
  assert.doesNotMatch(home, /katex\.min\.css|code\.css/);
});

test("highlights fenced code at build time", () => {
  assert.match(post, /<pre class="language-js"/);
  assert.match(post, /<span class="token keyword">const<\/span>/);
});
