import BentoProjects from '../../components/projects/BentoProjects';
import ExternalLink from '../../components/ExternalLink';
import { GITHUB_URL } from '../../data/site';
import Icon from '../../components/Icon';

export default function Projects() {
  return (
    <div className="page-shell">
      <header className="page-header projects-header">
        <h1>Software Projects</h1>
        <ExternalLink className="text-link" href={GITHUB_URL}>GitHub profile <Icon name="external" /></ExternalLink>
      </header>
      <BentoProjects />
    </div>
  );
}
