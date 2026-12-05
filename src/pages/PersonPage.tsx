import { Link } from "react-router";
import SiteNav from "../components/SiteNav";
import { crawlProjects, personPage, domainsAndToolsCard } from "../data/searchPages";
import { info, experiences, certifications, education } from "../data/data";
import JsonLd from "../seo/JsonLd";
import PageMeta from "../seo/PageMeta";
import styles from "./SearchPages.module.css";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: personPage.title,
  description: personPage.description,
  url: `https://faenx.github.io/${personPage.slug}/`,
  mainEntity: {
    "@type": "Person",
    name: info.name,
    alternateName: "Emmanuel Davidson",
    email: info.email,
    jobTitle: info.title,
    sameAs: info.links.map((link) => link.href),
    knowsAbout: [
      "platform engineering",
      "kubernetes",
      "gitops",
      "data platforms",
      "agent systems",
      "applied analytics",
      "cloud architecture",
      "observability",
    ],
  },
};

export default function PersonPage() {
  return (
    <div className={styles.page}>
      <PageMeta
        title={personPage.title}
        description={personPage.description}
        path={`/${personPage.slug}/`}
        keywords={personPage.keywords}
      />
      <JsonLd data={personSchema} />
      <SiteNav />

      <main>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>Emmanuel Davidson</p>
          <h1 className={styles.title}>{personPage.headline}</h1>
          <p className={styles.intro}>{personPage.intro}</p>
          <div className={styles.cta}>
            <a
              className={`${styles.button} ${styles.buttonPrimary}`}
              href={`mailto:${info.email}`}
            >
              {info.email}
            </a>
            <Link className={`${styles.button} ${styles.buttonSecondary}`} to="/#projects">
              View projects
            </Link>
          </div>
        </section>

        <section className={`${styles.section} ${styles.grid}`}>
          {personPage.sections.map((section) => (
            <article key={section.title} className={styles.card}>
              <h2 className={styles.sectionTitle}>{section.title}</h2>
              <p className={styles.body}>{section.body}</p>
              {section.bullets ? (
                <ul className={styles.list}>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </section>

        <section className={`${styles.section}`}>
          <h2 className={styles.sectionTitle}>Domains & Abilities</h2>
          <p className={styles.body}>
            My work breaks down into four domains of expertise. Each domain has transferable
            engineering abilities and a curated set of tools with specific roles.
          </p>
          <ul className={styles.domainSummaryList}>
            {domainsAndToolsCard.entries.map((entry) => (
              <li key={entry.domainId} className={styles.domainSummaryItem}>
                <strong>{entry.domainLabel}.</strong> {entry.domainSummary}
              </li>
            ))}
          </ul>
          <p>
            <Link className={styles.aboutLink} to="/#expertise">
              See all domains and tools →
            </Link>
          </p>
        </section>

        <section className={styles.section} id="project-evidence">
          <h2 className={styles.sectionTitle}>Project evidence</h2>
        </section>

        <section className={styles.projectsGrid}>
          {crawlProjects
            .filter((project) => personPage.relatedProjectIds.includes(project.id))
            .map((project) => (
              <Link key={project.id} className={styles.projectLink} to={`/projects/${project.id}/`}>
                <article className={styles.card}>
                  <p className={styles.projectMeta}>{project.category}</p>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectBody}>{project.description}</p>
                </article>
              </Link>
            ))}
        </section>

        <section className={`${styles.section} ${styles.grid}`}>
          {experiences.map((exp) => (
            <article key={exp.id} className={styles.card}>
              <h2 className={styles.sectionTitle}>{exp.label}</h2>
              <p className={styles.expTitle}>{exp.title}</p>
              <p className={styles.expDate}>{exp.date}</p>
              <ul className={styles.list}>
                {exp.description.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className={`${styles.section}`}>
          <h2 className={styles.sectionTitle}>Certifications</h2>
          <ul className={styles.certList}>
            {certifications.map((c) => (
              <li key={c.title} className={styles.certItem}>
                <p className={styles.certTitle}>{c.title}</p>
                <p className={styles.certMeta}>
                  {c.issuer} · {c.date}
                  {c.expires ? ` · Expires ${c.expires}` : ""}
                </p>
                <p className={styles.body}>{c.description}</p>
                {c.credlyBadgeId && (
                  <a
                    href={`https://www.credly.com/badges/${c.credlyBadgeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.certVerify}
                  >
                    Verify on Credly →
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className={`${styles.section}`}>
          <h2 className={styles.sectionTitle}>Education</h2>
          <ul className={styles.certList}>
            {education.map((e) => (
              <li key={e.label} className={styles.certItem}>
                <p className={styles.certTitle}>{e.label}</p>
                <p className={styles.certMeta}>{e.date}</p>
                <p className={styles.body}>{e.description}</p>
                {e.highlights && e.highlights.length > 0 && (
                  <ul className={styles.list}>
                    {e.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className={`${styles.section} ${styles.contactBlock}`}>
          <h2 className={styles.sectionTitle}>Contact</h2>
          <p className={styles.body}>
            Open to platform engineering, data platform, and agent systems roles.
          </p>
          <div className={styles.cta}>
            <a
              className={`${styles.button} ${styles.buttonPrimary}`}
              href={`mailto:${info.email}`}
            >
              {info.email}
            </a>
            <a
              className={`${styles.button} ${styles.buttonSecondary}`}
              href={info.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className={`${styles.button} ${styles.buttonSecondary}`}
              href={info.links.find((l) => l.name === "GitHub")?.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </section>

        <footer className={styles.footer}>
          <p>
            {info.name} · {info.location} · Built with React, TypeScript, and Vite
          </p>
        </footer>
      </main>
    </div>
  );
}
