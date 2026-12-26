import Image from "next/image";
import Icon from "../../components/Icon";
import Link from 'next/link';
import OrganizationLogo from '../../components/OrganizationLogo';
import { educationEntries } from '../../data/research';
import { SKILLS } from '../../data/skills';

export default function AboutPage() {
  return (
    <div className="page-shell">
      <div className="about-intro">
        <header className="page-header">
          <h1>About Me</h1>
          <p className="lead">
            I’m Roni Altshuler, a second-year PhD student in the Ron-Harel Lab at
            the Technion. I combine experimental immunology with computational biology.
          </p>
        </header>

        <Image className="workspace-art" src="/illustrations/workspace.svg" alt="" width={560} height={500} unoptimized priority />

        <section className="prose" aria-labelledby="about-motivation">
          <h2 id="about-motivation">What Brought Me Here</h2>
          <p>
            Watching friends face cancer led me to study <strong>Biomolecular Engineering</strong> and{' '}
            <strong>Bioinformatics</strong> at UC Santa Cruz. After working in genomics at
            Chan Zuckerberg Biohub, I joined the <strong>Immunometabolism &amp; Aging</strong> Lab
            at the Technion.
          </p>
          <p>
            I work at the bench and write code to analyze the data. My lab experience
            includes stromal cell and T-cell culture, flow cytometry, immunofluorescence,
            confocal microscopy, gene editing and sequencing. I also build analysis
            workflows for <strong>single-cell and spatial transcriptomics</strong>.
          </p>
          <p>
            I’ve played soccer my whole life and I’m a huge fan of the game. I also
            train for endurance events, go to the gym and build software around
            sports and music. I like to spend a free afternoon hiking, relaxing
            at the beach or trying a new coffee shop.
          </p>
          <Link className="text-link" href="/projects">Explore my software projects <Icon /></Link>
        </section>
      </div>

      <section id="education" className="content-section" aria-labelledby="education-heading">
        <h2 id="education-heading">Education</h2>
        <div className="timeline">
          {educationEntries().map((entry) => (
            <article className="timeline-entry surface-card" key={entry.id}>
              <div className="organization-entry-heading">
                <div>
                  <p className="eyebrow">{entry.date}</p>
                  <h3>{entry.subtitle}{entry.id === 'technion-phd' ? ' (In Progress)' : ''}</h3>
                  <p>{entry.title}</p>
                </div>
                <OrganizationLogo entry={entry} />
              </div>
              <p>{entry.summary}</p>
              {entry.id === 'technion-phd' && <Link className="text-link" href="/research#technion-phd">Current research <Icon /></Link>}
              {entry.id === 'ucsc-ms' && <Link className="text-link" href="/research#ucsc-genomics">Master’s research <Icon /></Link>}
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="content-section" aria-labelledby="skills-heading">
        <h2 id="skills-heading">Research Skills</h2>
        <div className="content-grid">
          {SKILLS.map((skill) => (
            <article className="surface-card" key={skill.pillar}>
              <h3>{skill.pillar}</h3>
              <p>{skill.description}</p>
              <ul className="tag-list" aria-label={`${skill.pillar} tools`}>
                {skill.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <ul>
                {skill.evidence.map((evidence) => (
                  <li key={evidence.href}><Link className="text-link" href={evidence.href}>{evidence.label} <Icon /></Link></li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
