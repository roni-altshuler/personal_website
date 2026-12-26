import Link from 'next/link';
import { PROJECTS } from '../../data/projects';
import { REPOSITORIES } from '../../data/repositories';
import { GITHUB_HANDLE } from '../../data/site';
import Icon from '../Icon';

const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function ProjectCard({ project, featured = false }) {
  const { name, displayName, demoLabel = 'View demo' } = project;
  const { language, stars, forks, updatedAt } = REPOSITORIES[name];
  const Heading = featured ? 'h3' : 'h2';
  const starLabel = `${stars} ${stars === 1 ? 'star' : 'stars'}`;
  return (
    <article id={featured ? undefined : name} aria-labelledby={`${name}-title`} className="project-card">
      <div className="repo-heading">
        <span className="repo-name"><Icon name="github" size={21} />{name}</span>
        <span className="repo-status">{project.status}</span>
      </div>
      <div className={featured ? 'selected-project-copy' : 'project-body'}>
        <Heading id={`${name}-title`}>{displayName}</Heading>
        <p>{project.description}</p>
        {featured ? (
          <Link className="text-link" href={`/projects#${name}`}>Explore {displayName} <Icon /></Link>
        ) : (
          <p className="project-evidence">
            {project.evidence}{' '}
            <a className="text-link" href={project.evidenceLink}>{project.evidenceLabel}</a>
          </p>
        )}
      </div>
      <div className="repo-meta">
        <span><i className={language.toLowerCase()} aria-hidden="true" />{language}</span>
        <a href={`https://api.github.com/repos/${GITHUB_HANDLE}/${name}/stargazers`}
          aria-label={`${starLabel}, public stargazers for ${displayName} on GitHub (JSON)`}
          title="Public stargazers on GitHub (JSON)">
          <Icon name="star" size={16} />{starLabel}
        </a>
        <span><Icon name="fork" size={16} />{forks} {forks === 1 ? 'fork' : 'forks'}</span>
        <span className="repo-push">Pushed <time dateTime={updatedAt}>{date.format(new Date(updatedAt))}</time></span>
      </div>
      {!featured && (
        <div className="project-actions">
          <a className="button button-secondary" href={project.link} aria-label={`View code: ${displayName} on GitHub`}>
            View code <Icon name="external" size={15} />
          </a>
          <a className="button" href={project.demo} aria-label={`${demoLabel}: ${displayName}`}>
            {demoLabel} <Icon name="external" size={15} />
          </a>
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
