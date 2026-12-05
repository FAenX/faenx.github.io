import { useState, useEffect } from "react";
import { Link } from "react-router";
import { info, projects, domains, outcomes, publications, certifications } from "../data/data";
import { personPage } from "../data/searchPages";
import { DownloadIcon, ArrowUpIcon } from "./icons";
import styles from "./HomeSections.module.css";

export default function HomeSections() {
  // Show 3 strongest projects (not 4 — avoids orphan in 3-col grid)
  const featuredProjects = projects.filter(p => p.id !== "task-master").slice(0, 3);

  // Cap abilities to top 3 and tools to top 5 per domain for scannability
  const domainCards = domains.map((domain, idx) => ({
    ...domain,
    index: idx + 1,
    topAbilities: domain.abilities.slice(0, 3),
    topTools: domain.tools.slice(0, 5),
  }));

  const aboutSection = personPage.sections.find((s) => s.title === "How I got here");

  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <div className={styles.wrapper}>
      {/* ─── Hero ─── */}
      <section className={`${styles.container} ${styles.hero}`} id="top">
        <div className={styles.heroLayout}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>{info.name}</p>
            <h1 className={styles.heroTitle}>
              I build the internal platforms product teams ship on
            </h1>
            <p className={styles.heroRole}>{info.title}</p>
            <div className={styles.accentLine} />
            <p className={styles.heroProof}>
              I build and operate cloud-native platforms, data infrastructure, and agent systems,
              cutting lead time from <strong>2 days to 25 minutes</strong> and increasing
              deploy frequency from <strong>2/week to 8/day</strong>.
            </p>
            <p className={styles.heroAvailability}>
              Open to platform engineering, data platform, and agent systems roles
              <br />
              {info.location} (UTC+3)
            </p>
            <div className={styles.heroCerts}>
              {certifications
                .filter((c) => c.title.includes("KCNA") || c.title.includes("AWS"))
                .map((c) => (
                  <span key={c.title} className={styles.certText}>
                    {c.title.split(":")[0].split(" — ")[0]}
                    {c.credlyBadgeId && (
                      <a
                        href={`https://www.credly.com/badges/${c.credlyBadgeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.certVerifyLink}
                      >
                        verify
                      </a>
                    )}
                  </span>
                ))}
            </div>
            <div className={styles.cta}>
              <a className={`${styles.button} ${styles.buttonPrimary}`} href={`mailto:${info.email}`}>
                Email me
              </a>
              <a
                className={`${styles.button} ${styles.buttonSecondary} ${styles.resumeBtn}`}
                href="/resume.pdf"
                download
              >
                <DownloadIcon size={16} /> Resume
              </a>
              <a className={styles.textLink} href="#projects">
                View projects →
              </a>
            </div>
          </div>
          <div className={styles.heroPhoto}>
            <img
              src={info.image}
              alt="Emmanuel K. Davidson"
              width={240}
              height={240}
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* ─── Selected Projects ─── */}
      <section className={`${styles.container} ${styles.section}`} id="projects">
        <h2 className={styles.sectionTitle}>Selected projects</h2>
        <p className={styles.sectionIntro}>
          Production systems I have designed, built, and operated, from platform infrastructure
          to data platforms and agent systems.
        </p>
        <div className={styles.projectsGrid}>
          {featuredProjects.map((project) => (
            <Link
              key={project.id}
              className={styles.projectLink}
              to={`/projects/${project.id}/`}
            >
              <article className={styles.card}>
                <p className={styles.projectMeta}>
                  {project.category}
                  {project.year ? ` · ${project.year}` : ""}
                </p>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectBody}>
                  {project.metaDescription ?? project.description}
                </p>
                {project.technologies.length > 0 && (
                  <div className={styles.techChips}>
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span key={tech} className={styles.chip}>
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className={styles.chip}>+{project.technologies.length - 5}</span>
                    )}
                  </div>
                )}
              </article>
            </Link>
          ))}
        </div>
        <div className={styles.viewAllRow}>
          <Link className={styles.viewAllLink} to="/emmanuel-davidson/#project-evidence">
            View all projects →
          </Link>
        </div>
      </section>

      {/* ─── About ─── */}
      <section className={`${styles.container} ${styles.section}`} id="about">
        <h2 className={styles.sectionTitle}>About</h2>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutTextCol}>
            <p className={styles.aboutText}>{personPage.intro}</p>
            {aboutSection && (
              <p className={`${styles.aboutText} ${styles.aboutHighlight}`}>
                {aboutSection.body}
              </p>
            )}
            <p>
              <Link className={styles.aboutLink} to="/emmanuel-davidson/">
                More about Emmanuel →
              </Link>
            </p>
          </div>
          <aside className={styles.aboutSidebar}>
            <div className={styles.aboutFactCard}>
              <h3 className={styles.aboutFactTitle}>Quick facts</h3>
              <dl className={styles.factList}>
                <div className={styles.factRow}>
                  <dt>Location</dt>
                  <dd>{info.location}</dd>
                </div>
                <div className={styles.factRow}>
                  <dt>Experience</dt>
                  <dd>{info.period}</dd>
                </div>
                <div className={styles.factRow}>
                  <dt>Certifications</dt>
                  <dd>
                    {certifications
                      .filter((c) => c.title.includes("KCNA") || c.title.includes("AWS"))
                      .map((c) => c.title.split(":")[0].split(" — ")[0])
                      .join(", ")}
                  </dd>
                </div>
                <div className={styles.factRow}>
                  <dt>Domains</dt>
                  <dd>{domains.length} engineering domains</dd>
                </div>
                <div className={styles.factRow}>
                  <dt>Publications</dt>
                  <dd>{publications.length} technical articles</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* ─── Expertise ─── */}
      <section className={`${styles.container} ${styles.section}`} id="expertise">
        <h2 className={styles.sectionTitle}>Domains of expertise</h2>
        <p className={styles.sectionIntro}>
          Four domains with transferable engineering abilities and tool inventories.
        </p>
        <div className={styles.domainsList}>
          {domainCards.map((domain) => (
            <div key={domain.id} className={styles.domainEntry}>
              <h3 className={styles.domainLabel}>
                <span className={styles.domainNumber}>
                  {String(domain.index).padStart(2, "0")}
                </span>
                {domain.label}
              </h3>
              <p className={styles.domainSummary}>{domain.summary}</p>
              <ul className={styles.domainAbilities}>
                {domain.topAbilities.map((ability) => (
                  <li key={ability}>{ability}</li>
                ))}
              </ul>
              <div className={styles.domainTools}>
                {domain.topTools.map((tool) => (
                  <span key={tool.name} className={styles.chip} title={tool.role}>
                    {tool.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Outcomes ─── */}
      <section className={`${styles.container} ${styles.section}`} id="outcomes">
        <h2 className={styles.sectionTitle}>What the work delivers</h2>
        <p className={styles.sectionIntro}>
          Concrete outcomes from production systems I have designed, built, and operated.
        </p>
        <table className={styles.outcomesTable}>
          <thead>
            <tr>
              <th>Metric</th>
              <th>Context</th>
            </tr>
          </thead>
          <tbody>
            {outcomes.map((outcome, i) => (
              <tr key={i} className={outcome.dora ? styles.outcomeRowDora : undefined}>
                <td className={styles.outcomeMetricCell}>{outcome.metric}</td>
                <td className={styles.outcomeContextCell}>{outcome.context}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* ─── Publications ─── */}
      <section className={`${styles.container} ${styles.section}`} id="publications">
        <h2 className={styles.sectionTitle}>Publications</h2>
        <p className={styles.sectionIntro}>
          Technical writing on Kubernetes, data engineering, agent systems, and API design.
        </p>
        <ul className={styles.pubPlainList}>
          {publications.map((pub) => (
            <li key={pub.title} className={styles.pubPlainItem}>
              <a
                href={pub.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.pubPlainLink}
              >
                {pub.title}
              </a>
              <span className={styles.pubPlainDesc}> — {pub.description}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ─── Contact ─── */}
      <section className={`${styles.container} ${styles.section}`} id="contact">
        <h2 className={styles.sectionTitle}>Contact</h2>
        <p className={styles.contactAvailability}>
          Currently open to platform engineering, data platform, and agent systems roles.
        </p>
        <div className={styles.contactGrid}>
          <a
            className={`${styles.button} ${styles.buttonPrimary}`}
            href={`mailto:${info.email}`}
          >
            {info.email}
          </a>
          <a
            className={styles.contactLink}
            href={info.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className={styles.contactLink}
            href={info.links.find((l) => l.name === "GitHub")?.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className={styles.contactLink}
            href={info.medium}
            target="_blank"
            rel="noopener noreferrer"
          >
            Medium
          </a>
          <a
            className={`${styles.button} ${styles.buttonSecondary} ${styles.resumeBtn}`}
            href="/resume.pdf"
            download
          >
            <DownloadIcon size={16} /> Resume
          </a>
        </div>
      </section>

      <footer className={`${styles.container} ${styles.footer}`}>
        <p>
          {info.name} · {info.location} · Built with React, TypeScript, and Vite
        </p>
      </footer>

      {showScrollTop && (
        <button
          className={styles.scrollTop}
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          <ArrowUpIcon size={20} />
        </button>
      )}
    </div>
  );
}
