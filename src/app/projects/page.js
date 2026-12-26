import BentoProjects from '../../components/projects/BentoProjects';
import { SNAPSHOT_DATE } from '../../data/repositories';
import { GITHUB_URL } from '../../data/site';
import Icon from '../../components/Icon';

export default function Projects() {
  return (
    <div className="page-shell">
      <header className="page-header projects-header">
        <div>
          <h1>Software Projects</h1>
          <p className="lead">I build forecasting tools for sports and software for exploring music.</p>
        </div>
        <a className="text-link" href={GITHUB_URL}>GitHub profile <Icon name="external" /></a>
      </header>
      <p className="release-note">
        <strong>GitHub snapshot · <time dateTime={SNAPSHOT_DATE}>{new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(SNAPSHOT_DATE))}</time></strong>
        <span>Push dates cover all branches. Demos open the last public release. Star counts link to GitHub’s public list in JSON.</span>
      </p>
      <BentoProjects />
    </div>
  );
}
