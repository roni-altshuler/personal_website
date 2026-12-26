import Image from "next/image";
import ExternalLink from '../../components/ExternalLink';
import Icon from "../../components/Icon";
import Link from 'next/link';
import OrganizationLogo from '../../components/OrganizationLogo';
import { researchEntries } from '../../data/research';

function Contributions({ bullets }) {
  return (
    <ul>
      {bullets.map((bullet, index) => (
        <li key={index}>
          {Array.isArray(bullet) ? (
            <>
              <strong>{bullet[0]}</strong>
              <ul>
                {bullet.slice(1).map((item) => <li key={item}>{item}</li>)}
              </ul>
            </>
          ) : bullet}
        </li>
      ))}
    </ul>
  );
}

export default function ResearchPage() {
  return (
    <div className="page-shell">
      <header className="page-header illustrated-heading">
        <h1>Research & Experience</h1>
        <p className="lead">
          I combine experimental immunology and computational biology at the
          Technion. My earlier work spans single-cell genomics, spatial
          transcriptomics, image analysis and gene editing.
        </p>
        <Image className="heading-art" src="/illustrations/cells.svg" alt="" width={420} height={216} unoptimized priority />
      </header>

      <div className="timeline">
        {researchEntries().map((entry) => (
          <article className="timeline-entry surface-card" id={entry.id} key={entry.id} aria-labelledby={`${entry.id}-title`}>
            <div className="organization-entry-heading">
              <div>
                <p className="eyebrow">{entry.date}</p>
                <h2 id={`${entry.id}-title`}>{entry.role || entry.title}</h2>
                <p>{entry.id === 'technion-phd' ? entry.title : entry.subtitle}</p>
              </div>
              <OrganizationLogo entry={entry} />
            </div>
            <div className="prose">
              <p>{entry.summary}</p>
              <Contributions bullets={entry.bullets} />
            </div>
            <ul className="tag-list" aria-label="Methods">
              {entry.methods.map((method) => <li key={method}>{method}</li>)}
            </ul>
            <ExternalLink className="text-link" href={entry.link}>
              {entry.linkLabel} <Icon name="external" size={16} />
            </ExternalLink>
          </article>
        ))}
      </div>

      <section className="content-section prose" aria-labelledby="research-connect">
        <h2 id="research-connect">Research Interests</h2>
        <p>
          I enjoy work that connects experimental questions with computational analysis.
          If your interests overlap with immune metabolism, single cell biology, or
          spatial analysis, <Link className="text-link" href="/contact">get in touch</Link>.
        </p>
      </section>
    </div>
  );
}
