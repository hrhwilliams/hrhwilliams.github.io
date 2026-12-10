import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import math from "./math.js";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(syntaxHighlight);
  eleventyConfig.amendLibrary("md", (md) => md.use(math));
  eleventyConfig.addPassthroughCopy("website/fonts");
  eleventyConfig.addPassthroughCopy("website/code.css");
  eleventyConfig.addPassthroughCopy("website/assets");
  eleventyConfig.addPassthroughCopy({
    "website/favicon.ico": "favicon.ico",
    "node_modules/katex/dist/katex.min.css": "katex/katex.min.css",
    "node_modules/katex/dist/fonts": "katex/fonts",
  });
  eleventyConfig.addFilter("isoDate", (date) => date.toISOString().slice(0, 10));
}

export const config = {
  dir: { input: "website", output: "dist" },
  // TeX is full of {{ }} and {% %}; don't run Markdown through Nunjucks first.
  markdownTemplateEngine: false,
};
