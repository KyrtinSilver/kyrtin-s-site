const fs = require("fs");
const path = require("path");
const rssPlugin = require("@11ty/eleventy-plugin-rss");
const markdownIt = require("markdown-it");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPlugin(rssPlugin);
  eleventyConfig.addGlobalData("now", new Date());

  const mdSite = new markdownIt({
    html: true,
    typographer: true,
  });
  eleventyConfig.setLibrary("md", mdSite);

  const mdRss = new markdownIt({
    html: true,
    linkify: true,
    typographer: true,
  });

  const mdSmart = new markdownIt("zero", { typographer: true });
  mdSmart.core.ruler.enable(["replacements", "smartquotes"]);
  mdSmart.inline.ruler.enable(["text"]);

  function smartText(value) {
    if (!value) return "";
    const withRanges = String(value).replace(/\b((?:19|20)\d\d)-((?:19|20)\d\d)\b/g, "$1\u2013$2");
    const parsed = mdSmart.parseInline(withRanges, {});
    return parsed[0] && parsed[0].children
      ? parsed[0].children.map((t) => t.content).join("")
      : withRanges;
  }

  eleventyConfig.addFilter("smartText", smartText);

  eleventyConfig.addFilter("searchText", function (value) {
    return String(value || "")
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  });

  eleventyConfig.addFilter("rssContent", function (content) {
    if (!content) return "";
    return mdRss.render(content);
  });

  function sortEssaysNewestFirst(a, b) {
    const aDate = a.data.date ? new Date(a.data.date) : a.date;
    const bDate = b.data.date ? new Date(b.data.date) : b.date;

    const dateComparison = bDate - aDate;
    if (dateComparison !== 0) return dateComparison;

    const aNum = parseInt((String(a.data.title || "").match(/^(\d+)/) || [0, 0])[1], 10);
    const bNum = parseInt((String(b.data.title || "").match(/^(\d+)/) || [0, 0])[1], 10);
    return bNum - aNum;
  }

  eleventyConfig.addCollection("essays", function (collection) {
    return collection
      .getFilteredByGlob("src/essays/**/*.md")
      .filter((item) => !item.inputPath.endsWith("index.md"))
      .sort(sortEssaysNewestFirst);
  });

  eleventyConfig.addCollection("essaysByYear", function (collection) {
    const essays = collection
      .getFilteredByGlob("src/essays/**/*.md")
      .filter((item) => !item.inputPath.endsWith("index.md"))
      .sort(sortEssaysNewestFirst);

    const groups = [];
    essays.forEach((item) => {
      const d = item.data.date ? new Date(item.data.date) : item.date;
      const year = String(d.getUTCFullYear());
      let group = groups[groups.length - 1];
      if (!group || group.year !== year) {
        group = { year, items: [] };
        groups.push(group);
      }
      group.items.push(item);
    });
    return groups;
  });

  eleventyConfig.addCollection("research", function (collection) {
    return collection
      .getFilteredByGlob("src/research/**/*.md")
      .filter((item) => !item.inputPath.endsWith("index.md"))
      .sort((a, b) => {
        const aDate = a.data.date ? new Date(a.data.date) : a.date;
        const bDate = b.data.date ? new Date(b.data.date) : b.date;
        return bDate - aDate;
      });
  });

  eleventyConfig.addFilter("date", (dateObj) => {
    if (!dateObj) return "";
    const utcDate = new Date(dateObj);
    utcDate.setUTCHours(12, 0, 0, 0);
    if (isNaN(utcDate.getTime())) return "";
    return utcDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
  });

  eleventyConfig.addFilter("currentYear", () => new Date().getFullYear());

  eleventyConfig.addFilter("archiveNumber", (title) => {
    const match = String(title || "").match(/^(\d+)\s+-\s+/);
    return match ? match[1] : "";
  });

  eleventyConfig.addFilter("archiveName", (title) => {
    const text = String(title || "");
    const match = text.match(/^\d+\s+-\s+([\s\S]+)$/);
    return smartText(match ? match[1] : text);
  });

  eleventyConfig.addFilter("jsonString", (value) => JSON.stringify(String(value ?? "")));

  eleventyConfig.addFilter("isoDateOnly", (dateObj) => {
    if (!dateObj) return "";
    const d = new Date(dateObj);
    if (isNaN(d.getTime())) return "";
    return d.toISOString().split("T")[0];
  });

  eleventyConfig.addFilter("yearOf", (dateObj) => {
    if (!dateObj) return "";
    const d = new Date(dateObj);
    return isNaN(d.getTime()) ? "" : String(d.getUTCFullYear());
  });

  eleventyConfig.addFilter("monthDay", (dateObj) => {
    if (!dateObj) return "";
    const d = new Date(dateObj);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  });

  const VENUES = [
    "Studies in Computational Intelligence",
    "Biologically Inspired Cognitive Architectures",
    "Cognitive Systems Research",
  ];

  eleventyConfig.addFilter("venueOf", (tags) => {
    if (!Array.isArray(tags)) return "";
    const found = tags.filter((t) => VENUES.includes(t));
    return found.length ? found[found.length - 1] : "";
  });

  eleventyConfig.addFilter("topicTags", (tags) => {
    if (!Array.isArray(tags)) return [];
    return tags.filter((t) => !VENUES.includes(t) && t !== "research");
  });

  eleventyConfig.addFilter("sourceName", (url) => {
    if (!url) return "";
    let host = "";
    try {
      host = new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return "";
    }
    const names = {
      "researchgate.net": "ResearchGate",
      "sciencedirect.com": "ScienceDirect",
      "bibliotekanauki.pl": "Biblioteka Nauki",
      "ojs.bonviewpress.com": "Journal of Data Science and Intelligent Systems",
      "link.springer.com": "Springer",
    };
    return names[host] || host;
  });

  /* Reject scraped frontmatter fragments (trailing ellipsis, unbalanced quotes,
     or leaked markdown blockquote prefixes) from catalogue subtitles. */
  function isFragmentDesc(description) {
    if (!description) return true;
    const d = String(description).trim();
    if (!d || /(\.\.\.|\u2026)$/.test(d)) return true;
    if (/(?:^>+\s*|\s>+\s*(?=["\u201C>\u2013-]))/.test(d)) return true;
    const straightQuotes = (d.match(/"/g) || []).length;
    if (straightQuotes % 2 !== 0) return true;
    const openCurly = (d.match(/\u201C/g) || []).length;
    const closeCurly = (d.match(/\u201D/g) || []).length;
    if (openCurly !== closeCurly) return true;
    return false;
  }

  eleventyConfig.addFilter("completeDesc", function (description) {
    if (isFragmentDesc(description)) return "";
    return smartText(String(description).trim());
  });

  eleventyConfig.addFilter("autoDescription", function (content, description) {
    if (!isFragmentDesc(description)) return smartText(String(description).trim());
    if (!content || typeof content !== "string") return "";

    const text = content
      .replace(/<[^>]+>/g, " ")
      .replace(/&quot;/g, '"')
      .replace(/&#0?39;/g, "'")
      .replace(/&amp;/g, "&")
      .replace(/&nbsp;/g, " ")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[#*_`~]/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (text.length <= 160) return text;

    // Prefer a complete sentence up to 180 characters when available.
    const sentenceWindow = text.substring(0, 180);
    const lastBreak = Math.max(
      sentenceWindow.lastIndexOf(". "),
      sentenceWindow.lastIndexOf("? "),
      sentenceWindow.lastIndexOf("! ")
    );
    if (lastBreak > 50) return sentenceWindow.substring(0, lastBreak + 1).trim();

    const clipped = text.substring(0, 155);
    const lastSpace = clipped.lastIndexOf(" ");
    return (lastSpace > 0 ? clipped.substring(0, lastSpace) : clipped).replace(/[,;:\-–—]+$/, "") + "\u2026";
  });

  function safeSlug(filePath) {
    const name = path.basename(filePath, path.extname(filePath));
    return name
      .replace(/[\u201C\u201D\u201E\u201F\u2033\u2036""]/g, "")
      .replace(/[\u2018\u2019\u201A\u201B\u2032\u2035'']/g, "")
      .replace(/[''?!%]/g, "")
      .replace(/ /g, "_");
  }

  eleventyConfig.addGlobalData("eleventyComputed", {
    permalink: function (data) {
      if (data.permalink === false) return false;
      if (data.permalink) return data.permalink;
      if (data.page && data.page.inputPath) {
        const inputPath = data.page.inputPath;
        if (inputPath.includes("/essays/") && !inputPath.endsWith("index.md")) {
          return `/essays/${safeSlug(inputPath)}/`;
        }
        if (inputPath.includes("/research/") && !inputPath.endsWith("index.md")) {
          return `/research/${safeSlug(inputPath)}/`;
        }
      }
      return undefined;
    },
  });

  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/assets");

  eleventyConfig.on("eleventy.after", () => {
    fs.writeFileSync("docs/.nojekyll", "");
  });

  eleventyConfig.addFilter("isoDate", function (date) {
    return date ? new Date(date).toISOString() : new Date().toISOString();
  });

  eleventyConfig.addFilter("absoluteUrl", function (url, base) {
    try {
      return new URL(url, base).toString();
    } catch (e) {
      return base + url;
    }
  });

  eleventyConfig.addFilter("adjustedTimestamp", function (essay, allEssays) {
    const baseDate = essay.data.date ? new Date(essay.data.date) : essay.date;
    const dateStr = baseDate.toISOString().split("T")[0];
    const essaysOnSameDate = allEssays.filter((e) => {
      const eDate = e.data.date ? new Date(e.data.date) : e.date;
      return eDate.toISOString().split("T")[0] === dateStr;
    });

    if (essaysOnSameDate.length === 1) {
      const noonDate = new Date(baseDate);
      noonDate.setUTCHours(12, 0, 0, 0);
      return noonDate;
    }

    essaysOnSameDate.sort((a, b) => {
      const aNum = parseInt((String(a.data.title || "").match(/^(\d+)/) || [0, 0])[1], 10);
      const bNum = parseInt((String(b.data.title || "").match(/^(\d+)/) || [0, 0])[1], 10);
      return aNum - bNum;
    });

    const essayIndex = essaysOnSameDate.findIndex((e) => e.url === essay.url);
    const adjustedDate = new Date(baseDate);
    adjustedDate.setUTCHours(12, essayIndex * 15, 0, 0);
    return adjustedDate;
  });

  return {
    dir: {
      input: "src",
      output: "docs",
      includes: "_includes",
      layouts: "_includes/layouts",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk",
  };
};
