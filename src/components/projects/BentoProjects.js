import Link from 'next/link';
import { PROJECTS } from '../../data/projects';
import { REPOSITORIES } from '../../data/repositories';
import ExternalLink from '../ExternalLink';
import Icon from '../Icon';

const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function ProjectCard({ project, featured = false }) {
  const { name, displayName, description, evidence, link } = project;
  const { language, stars, forks, updatedAt } = REPOSITORIES[name];
  const Heading = featured ? 'h3' : 'h2';
  return (
    <article id={featured ? undefined : name} aria-labelledby={`${name}-title`} className="project-card">
      <span id={featured ? undefined : project.legacyAnchor} className="repo-name"><Icon name="github" size={21} />{name}</span>
      <div className={featured ? 'selected-project-copy' : 'project-body'}>
        <Heading id={`${name}-title`}>{displayName}</Heading>
        <p>{description}</p>
        {featured ? (
          <Link className="text-link" href={`/projects#${name}`}>Explore {displayName} <Icon /></Link>
        ) : (
          <p className="project-evidence">{evidence}</p>
        )}
      </div>
      <div className="repo-meta">
        <span><i className={language.toLowerCase()} aria-hidden="true" />{language}</span>
        <span><Icon name="star" size={16} />{stars} {stars === 1 ? 'star' : 'stars'}</span>
        <span><Icon name="fork" size={16} />{forks} {forks === 1 ? 'fork' : 'forks'}</span>
        <span className="repo-push" title="Most recent push to any branch, UTC">Pushed <time dateTime={updatedAt}>{date.format(new Date(updatedAt))}</time></span>
      </div>
      {!featured && (
        <div className="project-actions">
          <ExternalLink className="button" href={link} aria-label={`View on GitHub, ${displayName}`}>
            View on GitHub <Icon name="external" size={15} />
          </ExternalLink>
        </div>
      )}
    </article>
  );
}

export default function BentoProjects() {
  return (
    <div className="project-grid">
      {PROJECTS.map(project => <ProjectCard project={project} key={project.name} />)}
    </div>
  );
}
