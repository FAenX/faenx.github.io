import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  info,
  experiences,
  projects,
  certifications,
  education,
  publications,
  domains,
  proofPoints,
  type Project,
} from "./data";
import { homeMarkdown, personMarkdown, llmsTxt, llmsFullTxt } from "./markdownGen";
import { slugOf, newIssueUrl, COMMENTS_REPO, renderComment, loadDiscussions } from "../lib/comments";
import { publishedArticleFiles } from "../lib/articles-files";

const blogDir = path.join(process.cwd(), "src/content/blog");

/** Tools no site surface may name; the technologies line and LinkedIn skills list are the exceptions (AGENTS.md). */
const BANNED_TOOL_NAMES = [
  "Airflow", "Spark", "Delta Lake", "Dremio", "dbt", "KEDA",
  "Hermes", "NATS", "Slack", "FastAPI", "React", "Next.js",
  "NestJS", "ArgoCD", "Kaniko", "OpenBao", "ESO",
  "Keycloak", "Cilium", "Traefik", "cert-manager", "Great Expectations",
  "Glue", "PostgreSQL", "Helm", "Terraform", "Ansible",
  "GitHub Actions", "GHCR", "Power BI", "Azure", "Grafana",
  "Databricks", "D3", "Solidity", "Ollama", "OpenAI",
  "Trivy", "Redis", "Docker",
];

describe("portfolio data", () => {
  it("identity is Emmanuel K. Davidson, Platform Engineer & Architect", () => {
    expect(info.name).toBe("Emmanuel K. Davidson");
    expect(info.title).toBe("Platform Engineer & Architect");
  });

  it("hero image points to the silhouette", () => {
    expect(info.image).toBe("/hero-silhouette.png");
  });

  it("OWA role is Senior Software Engineer & Platform Architect, starts 2023", () => {
    const owa = experiences.find((e) => e.id === "one-world-analytics");
    expect(owa).toBeDefined();
    expect(owa!.title).toBe("Senior Software Engineer & Platform Architect");
    expect(owa!.date).toContain("2023");
    expect(owa!.date).not.toMatch(/2020.*Present/);
    expect(owa!.title).not.toContain("Lead Data Engineer");
  });

  it("has 4 experiences with correct timeline", () => {
    expect(experiences.length).toBe(4);
    const rushaCorp = experiences.find((e) => e.id === "rusha-corp");
    expect(rushaCorp?.title).toContain("Founder");
    const jitu = experiences.find((e) => e.id === "the-jitu");
    expect(jitu?.date).toContain("2021");
    expect(jitu?.date).toContain("2023");
    const touch = experiences.find((e) => e.id === "touch-inspiration");
    expect(touch?.date).toContain("2019");
    expect(touch?.date).toContain("2021");
  });

  it("top-level portfolio projects are present with capability descriptions", () => {
    const expectedIds = ["rusha", "tierraviva", "dremio-oss-fork", "task-master"];
    expect(projects.length).toBe(4);
    for (const id of expectedIds) {
      const p = projects.find((proj) => proj.id === id) as Project | undefined;
      expect(p, `project ${id} should exist`).toBeDefined();
      expect(p!.description.length).toBeGreaterThan(0);
    }
  });

  it("no stale Rusha Spark / Hive Metastore leftovers", () => {
    for (const p of projects) {
      expect(p.title).not.toContain("Rusha Spark");
      expect(p.title).not.toContain("Hive Metastore");
      expect(p.description).not.toContain("Hive Metastore");
    }
  });

  it("TierraViva is represented as one platform-level project with agents", () => {
    const tierraviva = projects.find((p) => p.id === "tierraviva");
    expect(tierraviva?.description).toContain("biodiversity intelligence");
    expect(tierraviva?.description).toContain("agent");
    expect(projects.find((p) => p.id === "owa-airflow")).toBeUndefined();
    expect(projects.find((p) => p.id === "humboldt")).toBeUndefined();
  });

  it("standalone Agentic Systems project is removed, agents live in TierraViva", () => {
    expect(projects.find((p) => p.id === "hermes")).toBeUndefined();
    const tierraviva = projects.find((p) => p.id === "tierraviva") as Project;
    expect(tierraviva.description).toContain("agent");
  });

  it("Task Master is a standalone project and still mentioned in Rusha as a tenant", () => {
    const taskMaster = projects.find((p) => p.id === "task-master") as Project;
    expect(taskMaster, "task-master project should exist").toBeDefined();
    expect(taskMaster.description).toContain("work-packet tracker");
    expect(taskMaster.githubUrl).toBe("https://github.com/Rusha-Corp/contract-engineering-skills");
    const rusha = projects.find((p) => p.id === "rusha") as Project;
    expect(rusha.description).toContain("Task Master");
  });

  it("Rusha is owned by Rusha-Corp, not attributed to One World Analytics", () => {
    const rusha = projects.find((p) => p.id === "rusha") as Project;
    expect(rusha).toBeDefined();
    expect(rusha.description).toContain("Rusha-Corp");
    expect(rusha.description).not.toContain("Personal project");
    expect(rusha.githubUrl).toBe("https://github.com/Rusha-Corp");
  });

  it("every project has 3-6 capability tags with no tool names", () => {
    const banned = BANNED_TOOL_NAMES;
    const bannedRe = new RegExp("\\b(" + banned.join("|") + ")\\b", "i");
    // Every rendered figure, project or article, names no tool.
    for (const file of fs.readdirSync(path.join(process.cwd(), "public", "blog", "diagrams")).filter((f) => f.endsWith(".svg"))) {
      const words = [...fs.readFileSync(path.join(process.cwd(), "public", "blog", "diagrams", file), "utf8").matchAll(/>([^<>]+)<\//g)].map((m) => m[1]).join(" ");
      expect(words, `${file} names no tools`).not.toMatch(bannedRe);
    }

    for (const project of projects) {
      expect(project.capabilities.length, `project ${project.id} needs 3-6 capabilities`).toBeGreaterThanOrEqual(3);
      expect(project.capabilities.length, `project ${project.id} has too many capabilities`).toBeLessThanOrEqual(6);
      for (const cap of project.capabilities) {
        expect(cap, `project ${project.id} capability "${cap}" names a tool`).not.toMatch(bannedRe);
      }
    }
  });

  it("certifications list AWS SAA + Google Data Analytics + KCNA", () => {
    expect(certifications.length).toBe(3);
    expect(
      certifications.some((c) => c.title.includes("AWS Certified Solutions Architect"))
    ).toBe(true);
    expect(
      certifications.some((c) => c.title.includes("Google Data Analytics"))
    ).toBe(true);
    const kcna = certifications.find((c) => c.title.includes("KCNA"));
    expect(kcna).toBeDefined();
    expect(kcna!.issuer).toBe("The Linux Foundation");
    expect(kcna!.credlyBadgeId).toBe("8c88fa2d-8bb9-4a6b-861e-0851f62cf0d7");
    expect(kcna!.certificateId).toBe("LF-urra1y7iek");
  });

  it("education has correct dates", () => {
    expect(education.length).toBe(2);
    const uon = education.find((e) => e.label === "University of Nairobi");
    expect(uon?.date).toContain("2018");
    expect(uon?.date).toContain("2019");
    const uoe = education.find((e) => e.label === "University of Eldoret");
    expect(uoe?.date).toContain("2013");
    expect(uoe?.date).toContain("2016");
  });

  it("has publications with real article URLs (not bare profile links)", () => {
    expect(publications.length).toBeGreaterThanOrEqual(6);
    for (const pub of publications) {
      expect(pub.title.length).toBeGreaterThan(0);
      expect(pub.description.length).toBeGreaterThan(0);
      // Every URL must be a direct article link, not the bare Medium profile
      const isMediumArticle = pub.url.includes("medium.com/@emmanueldavidson/");
      const isPortfolioArticle = pub.url.includes("faenx.github.io/blog/");
      expect(isMediumArticle || isPortfolioArticle).toBe(true);
      if (isMediumArticle) {
        expect(pub.url.length).toBeGreaterThan("medium.com/@emmanueldavidson".length + 10);
      }
    }
  });

  it("defines the 4 canonical domains with skill inventories", () => {
    const expectedIds = [
      "platform-engineering",
      "data-platform-engineering",
      "agent-systems",
      "applied-analytics",
    ] as const;
    expect(domains.length).toBe(4);
    expect(domains.map((d) => d.id)).toEqual(expectedIds);
    expect(domains.map((d) => d.label)).toEqual([
      "Platform Engineering",
      "Data Platform Engineering",
      "Agent Systems",
      "Applied Analytics",
    ]);
    for (const domain of domains) {
      expect(domain.summary.length).toBeGreaterThan(0);
      expect(domain.abilities.length).toBeGreaterThanOrEqual(3);
      expect(domain.skills.length).toBeGreaterThanOrEqual(5);
      for (const ability of domain.abilities) {
        expect(ability.length).toBeGreaterThan(0);
      }
      for (const skill of domain.skills) {
        expect(skill.length).toBeGreaterThan(0);
      }
    }
  });

  it("no banned tool names in experience, project prose, domain skills, or diagrams", () => {
    const banned = BANNED_TOOL_NAMES;
    const bannedRe = new RegExp("\\b(" + banned.join("|") + ")\\b", "i");

    // Check experience descriptions
    for (const exp of experiences) {
      for (const desc of exp.description) {
        expect(desc, `experience ${exp.id} should not name tools: ${desc}`).not.toMatch(bannedRe);
      }
    }

    // Check project prose fields (skip faenx which mentions Astro — the site itself)
    for (const project of projects) {
      if (project.id === "faenx") continue;
      expect(project.description, `project ${project.id} description`).not.toMatch(bannedRe);
      if (project.approach) expect(project.approach, `project ${project.id} approach`).not.toMatch(bannedRe);
      if (project.problem) expect(project.problem, `project ${project.id} problem`).not.toMatch(bannedRe);
      if (project.metaDescription) expect(project.metaDescription, `project ${project.id} metaDescription`).not.toMatch(bannedRe);
      if (project.projectOutcomes) {
        for (const outcome of project.projectOutcomes) {
          expect(outcome, `project ${project.id} outcome`).not.toMatch(bannedRe);
        }
      }
      for (const diagram of project.diagrams ?? []) {
        expect(`${diagram.heading} ${diagram.caption}`, `project ${project.id} diagram text`).not.toMatch(bannedRe);
        if (diagram.url.endsWith(".svg")) {
          const svg = fs.readFileSync(path.join(process.cwd(), "public", diagram.url), "utf8");
          const words = [...svg.matchAll(/>([^<>]+)<\//g)].map((m) => m[1]).join(" ");
          expect(words, `${diagram.url} names no tools`).not.toMatch(bannedRe);
        }
      }
      for (const cap of project.capabilities) {
        expect(cap, `project ${project.id} capability "${cap}"`).not.toMatch(bannedRe);
      }
    }

    // Check domain abilities and skills
    for (const domain of domains) {
      for (const ability of domain.abilities) {
        expect(ability, `domain ${domain.id} ability`).not.toMatch(bannedRe);
      }
      for (const skill of domain.skills) {
        expect(skill, `domain ${domain.id} skill`).not.toMatch(bannedRe);
      }
    }
  });

  it("every project has one to three diagrams that point at rendered files in public/blog/diagrams", () => {
    for (const project of projects) {
      const diagrams = project.diagrams ?? [];
      expect(diagrams.length, `project ${project.id} has diagrams`).toBeGreaterThanOrEqual(1);
      expect(diagrams.length, `project ${project.id} diagram count`).toBeLessThanOrEqual(3);
      for (const diagram of diagrams) {
        expect(diagram.url, `project ${project.id} diagram url format`).toMatch(/^\/blog\/diagrams\/[a-z0-9-]+\.(svg|webp)$/);
        expect(fs.existsSync(path.join(process.cwd(), "public", diagram.url)), `project ${project.id} diagram file exists: ${diagram.url}`).toBe(true);
        expect(diagram.heading.length, `project ${project.id} diagram heading`).toBeGreaterThan(2);
        expect(diagram.caption.length, `project ${project.id} diagram caption`).toBeGreaterThan(40);
      }
    }
  });

  it("every architecture diagram carries no banned text and states its own title and description", () => {
    const banned = /\b(78%|25\+ services|3 environments|P95|60[–-]80%|2\/week|8\/day|25 minutes)\b/i;
    for (const project of projects) {
      for (const diagram of project.diagrams ?? []) {
        if (!diagram.url.endsWith(".svg")) continue;
        const svg = fs.readFileSync(path.join(process.cwd(), "public", diagram.url), "utf8");
        const words = [...svg.matchAll(/>([^<>]+)<\//g)].map((m) => m[1]).join(" ");
        expect(words, `${diagram.url} banned metrics`).not.toMatch(banned);
        expect(svg, `${diagram.url} has a title`).toMatch(/<title[^>]*>[^<]{4,}<\/title>/);
        expect(svg, `${diagram.url} has a description`).toMatch(/<desc[^>]*>[^<]{40,}<\/desc>/);
        expect(svg, `${diagram.url} loads nothing external`).not.toMatch(/<(script|image|foreignObject|a)\b|href=/);
      }
    }
  });

  it("every article links its architecture figures (one, or up to two for a guide) that exist and carry no banned text", () => {
    const banned = /\b(78%|25\+ services|3 environments|P95|60[–-]80%|2\/week|8\/day|25 minutes)\b/i;
    const articles = fs.readdirSync(blogDir).filter((f) => f.endsWith(".md"));
    let count = 0;
    for (const article of articles) {
      const text = fs.readFileSync(path.join(blogDir, article), "utf-8");
      const refs = [...text.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)].map((m) => m[1]);
      const isGuide = /^kind:\s*"guide"$/m.test(text);
      // A lesson carries one figure; a guide may carry two (docs/portfolio_contract.md § Article figures).
      const max = isGuide ? 2 : 1;
      expect(refs.length, `${article} carries at least one figure`).toBeGreaterThanOrEqual(1);
      expect(refs.length, `${article} carries at most ${max} figure(s)`).toBeLessThanOrEqual(max);
      for (const ref of refs) {
        count++;
        expect(ref, `article diagram ref format: ${ref}`).toMatch(/^\/blog\/diagrams\/[a-z0-9-]+\.svg$/);
        const file = path.join(process.cwd(), "public", ref);
        expect(fs.existsSync(file), `article diagram exists: ${ref}`).toBe(true);
        const svg = fs.readFileSync(file, "utf8");
        const words = [...svg.matchAll(/>([^<>]+)<\//g)].map((m) => m[1]).join(" ");
        expect(words, `${ref} banned metrics`).not.toMatch(banned);
        expect(svg, `${ref} has a title`).toMatch(/<title[^>]*>[^<]{4,}<\/title>/);
        expect(svg, `${ref} has a description`).toMatch(/<desc[^>]*>[^<]{40,}<\/desc>/);
        expect(svg, `${ref} loads nothing external`).not.toMatch(/<(script|image|foreignObject|a)\b|href=/);
      }
    }
    expect(count).toBeGreaterThanOrEqual(3);
  });

  it("every published article has a search-length description and a valid optional updated date", () => {
    // Search results and link previews cut a description at roughly 160 characters.
    const maxLength = 160;
    const articles = fs.readdirSync(blogDir).filter((f) => f.endsWith(".md"));
    for (const article of articles) {
      const text = fs.readFileSync(path.join(blogDir, article), "utf-8");
      const description = text.match(/^description: "(.+)"$/m)?.[1];
      expect(description, `${article} has a description`).toBeDefined();
      expect(description!.length, `${article} description length`).toBeLessThanOrEqual(maxLength);
      if (/^draft:\s*true$/m.test(text)) continue;
      const published = text.match(/^date: "(\d{4}-\d{2}-\d{2})"$/m)?.[1];
      expect(published, `${article} has an ISO date`).toBeDefined();
      const updated = text.match(/^updated: "(\d{4}-\d{2}-\d{2})"$/m)?.[1];
      if (updated) {
        expect(updated >= published!, `${article} updated date is not before the publication date`).toBe(true);
        const d = new Date(updated);
        expect(Number.isNaN(d.getTime()), `${article} updated date parses`).toBe(false);
      }
    }
  });

  it("every published article has a 1200x630 link-preview card, and the default card exists", () => {
    const pngSize = (file: string) => {
      const buf = fs.readFileSync(file);
      expect(buf.subarray(1, 4).toString("latin1"), `PNG signature: ${file}`).toBe("PNG");
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    };
    const articles = fs.readdirSync(blogDir).filter((f) => f.endsWith(".md"));
    for (const article of articles) {
      const text = fs.readFileSync(path.join(blogDir, article), "utf-8");
      if (/^draft:\s*true$/m.test(text)) continue;
      const card = path.join(process.cwd(), "public/blog/social", article.replace(/\.md$/, ".png"));
      expect(fs.existsSync(card), `run npm run social: ${card}`).toBe(true);
      expect(pngSize(card), card).toEqual({ width: 1200, height: 630 });
    }
    expect(pngSize(path.join(process.cwd(), "public/social/default.png"))).toEqual({ width: 1200, height: 630 });
  });

  it("no unconfirmed metrics in data or generated markdown (AGENTS.md ban list)", () => {
    const banned = [
      "60–80%", "60-80%", "networking cost", "8/day", "2/week",
      "25 minutes", "78%", "25+ services", "P95", "3 environments",
      "self-service adoption",
    ];
    const dataSurface = JSON.stringify({
      info, experiences, projects, domains, proofPoints, certifications, education, publications,
    });
    const markdownSurfaces = [homeMarkdown(), personMarkdown(), llmsTxt(), llmsFullTxt()];
    for (const bannedStr of banned) {
      expect(
        dataSurface,
        `data surface must not contain unconfirmed metric "${bannedStr}"`
      ).not.toContain(bannedStr);
      for (const md of markdownSurfaces) {
        expect(
          md,
          `generated markdown must not contain unconfirmed metric "${bannedStr}"`
        ).not.toContain(bannedStr);
      }
    }
  });

  it("no percentage figures in site data, articles, or generated markdown", () => {
    // A share stated as a percentage is a measured number. None is confirmed
    // (the golden-path "95%" was removed on 2026-12-31 as unmeasured). To use a
    // confirmed percentage, add it here as an allowed value.
    const allowed: string[] = [];
    const percent = /\d+\s?%/g;
    const found = (text: string) => [...text.matchAll(percent)].map((m) => m[0]).filter((v) => !allowed.includes(v));
    const dataSurface = JSON.stringify({ info, experiences, projects, domains, proofPoints, certifications, education, publications });
    for (const surface of [dataSurface, homeMarkdown(), personMarkdown(), llmsTxt(), llmsFullTxt()]) {
      expect(found(surface)).toEqual([]);
    }
    for (const article of fs.readdirSync(blogDir).filter((f) => f.endsWith(".md"))) {
      expect(found(fs.readFileSync(path.join(blogDir, article), "utf-8")), article).toEqual([]);
    }
  });

  it("article tags are skill names, never tool names, and no article slug takes a blog route", () => {
    const bannedRe = new RegExp("\\b(" + BANNED_TOOL_NAMES.join("|") + ")\\b", "i");
    const reserved = ["tags", "guides", "lessons", "index", "rss", "feed"];
    for (const article of fs.readdirSync(blogDir).filter((f) => f.endsWith(".md"))) {
      const text = fs.readFileSync(path.join(blogDir, article), "utf-8");
      const tags = /^tags:\s*\[(.*)\]$/m.exec(text)?.[1] ?? "";
      for (const tag of tags.split(",").map((t) => t.trim().replace(/^"|"$/g, "")).filter(Boolean)) {
        expect(tag, `${article} tag "${tag}" names no tool`).not.toMatch(bannedRe);
      }
      const slug = article.replace(/\.md$/, "");
      expect(reserved, `${article}: slug ${slug} is reserved for a blog route`).not.toContain(slug);
    }
  });

  it("a comment issue is matched to its article by the article URL in its body, and the privacy page covers comments", () => {
    expect(slugOf("Comments for a post\nhttps://faenx.github.io/blog/why-we-deleted-our-metrics-exporter/")).toBe("why-we-deleted-our-metrics-exporter");
    expect(slugOf("https://faenx.github.io/blog/")).toBeNull();
    expect(slugOf("https://medium.com/@x/some-post")).toBeNull();
    const link = new URL(newIssueUrl('A Title', 'https://faenx.github.io/blog/a-title/'));
    expect(link.origin + link.pathname).toBe(`https://github.com/${COMMENTS_REPO}/issues/new`);
    expect(link.searchParams.get('body')).toContain('https://faenx.github.io/blog/a-title/');
    const privacy = fs.readFileSync(path.join(process.cwd(), 'src/pages/privacy.astro'), 'utf-8');
    expect(privacy).toContain('Comments and likes');
    expect(privacy).toContain(COMMENTS_REPO);
  });

  it("a comment is rendered to HTML with raw HTML, unsafe links and images removed, and no headings", async () => {
    const hostile = [
      "<script>alert(1)</script><img src=x onerror=alert(1)>",
      "**bold** and <b>raw bold</b>",
      "# Heading in a comment",
      "[bad](javascript:alert(1)) [data](data:text/html,hi) [ok](https://example.org/page?a=1&b=2) [path](/blog/) [mail](mailto:a@b.c)",
      "![tracker](https://tracker.example/pixel.png)",
      "<https://auto.link>",
      "- [ ] task",
      "| a | b |\n|---|---|\n| 1 | 2 |",
      "```\nif (x < 1) { go(); }\n```",
      "> quoted *text*",
    ].join("\n\n");
    const html = await renderComment(hostile);
    const lower = html.toLowerCase();
    for (const forbidden of ["<script", "onerror", "<img", "javascript:", "data:text", "tracker.example", "<b>", "<h1", "<h2", "<h3"]) {
      expect(lower, `rendered comment contains ${forbidden}`).not.toContain(forbidden);
    }
    // Markdown that is safe keeps its meaning.
    expect(html).toContain("<strong>bold</strong>");
    expect(html).toContain('class="comment-heading"');
    expect(html).toContain("Heading in a comment");
    expect(html).toContain('<span>bad</span>');
    expect(html).toContain('<a href="https://example.org/page?a=1&amp;b=2" rel="nofollow noopener noreferrer">ok</a>');
    expect(html).toContain('<a href="mailto:a@b.c"');
    expect(html).toContain('<a href="https://auto.link"');
    expect(html).toContain("contains-task-list");
    expect(html).toContain("<table>");
    expect(html).toContain("<pre><code>if (x &lt; 1)");
    expect(html).toContain("<blockquote>");
  });

  it("the comment fixture loads into the discussion shape the page renders (same path as the live API)", async () => {
    process.env.COMMENTS_FIXTURE = path.join(process.cwd(), "scripts/comment-fixture.json");
    try {
      const discussions = await loadDiscussions();
      const discussion = discussions.get("why-we-deleted-our-metrics-exporter");
      expect(discussion, "the fixture issue matches its article by the article URL in its body").toBeDefined();
      expect(discussions.size).toBe(1);
      expect(discussion!.likes).toBe(4);
      expect(discussion!.issueNumber).toBe(9001);
      expect(discussion!.comments.map((c) => c.author)).toEqual(["sample-reader", "hostile-input", "[deleted]"]);
      expect(discussion!.comments[0].html).toContain("<strong>zero replicas</strong>");
      const hostile = discussion!.comments[1].html.toLowerCase();
      expect(hostile).not.toContain("<script");
      expect(hostile).not.toContain("javascript:");
      expect(hostile).not.toContain("<img");
    } finally {
      delete process.env.COMMENTS_FIXTURE;
    }
  });

  it("every published article is listed in publications with its own URL and date (the home page and person page read that list)", () => {
    const articles = publishedArticleFiles();
    expect(articles.length).toBeGreaterThanOrEqual(5);
    for (const article of articles) {
      const pub = publications.find((p) => p.url === `https://faenx.github.io/blog/${article.id}/`);
      expect(pub, `publications has no entry for ${article.id}`).toBeDefined();
      expect(pub!.title).toBe(article.title);
      expect(pub!.date, `publication date of ${article.id}`).toBe(article.date);
    }
  });

  it("exactly one published article is the starting point, and every link-preview card matches its article's title", () => {
    const featured = publishedArticleFiles().filter((a) => a.featured);
    expect(featured.map((a) => a.id)).toEqual(["architecting-enterprise-sign-in-and-authorization"]);
    const manifest = JSON.parse(fs.readFileSync(path.join(process.cwd(), "public/blog/social/manifest.json"), "utf-8")) as Record<string, { title: string }>;
    for (const article of publishedArticleFiles()) {
      expect(manifest[article.id]?.title, `run npm run social: stale card for ${article.id}`).toBe(article.title);
    }
  });

  it("proof points are generalized capability statements grounded in real work", () => {    expect(proofPoints.length).toBeGreaterThanOrEqual(4);
    const groundingRe = /Rusha-Corp|One World Analytics|platforms/i;
    for (const row of proofPoints) {
      expect(
        row.statement.length,
        `statement too short to be a generalization: ${row.statement}`
      ).toBeGreaterThan(40);
      expect(
        row.statement,
        "statements generalize; raw evidence (urls, commit counts, badge ids) belongs on project pages"
      ).not.toMatch(/https?:\/\/|commits ahead|credly/i);
      expect(row.grounding, `grounding missing for: ${row.statement}`).toMatch(groundingRe);
    }
    // Every proof point traces to the flagship systems in data.ts
    const dataSurface = JSON.stringify(projects);
    expect(dataSurface).toContain("dremio-oss-fork");
    expect(dataSurface).toContain("rusha");
    expect(dataSurface).toContain("tierraviva");
  });

  it("domain slugs form the canonical AI-SEO landing-page list", () => {
    const domainSlugs = domains.map((d) => d.slug);
    expect(domainSlugs).toEqual([
      "platform-systems",
      "data-platforms",
      "agent-systems",
      "applied-analytics",
    ]);
    const coreLandingPaths = [
      "/",
      "/emmanuel-davidson/",
      ...domainSlugs.map((s) => `/${s}/`),
      "/projects/",
      "/contact/",
    ];
    expect(new Set(coreLandingPaths).size).toBe(coreLandingPaths.length);
    for (const p of coreLandingPaths) {
      expect(p.startsWith("/")).toBe(true);
      expect(p.endsWith("/")).toBe(true);
    }
  });

  it("domain-serving projects exist and have capability descriptions", () => {
    const domainProjects = ["rusha", "tierraviva"];
    for (const id of domainProjects) {
      const project = projects.find((p) => p.id === id) as Project | undefined;
      expect(project, `project ${id} should exist`).toBeDefined();
      expect(
        project!.description.length,
        `project ${id} should have a capability description`
      ).toBeGreaterThan(0);
    }
  });
});
