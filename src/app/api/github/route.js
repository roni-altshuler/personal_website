import { PROJECTS } from '../../../data/projects';
import { REPOSITORIES } from '../../../data/repositories';

// Keep the existing public response shape, using the same release snapshot as the cards.
export const dynamic = 'force-static';

export function GET() {
  return Response.json(PROJECTS.map(({ name }) => ({ name, ...REPOSITORIES[name] })));
}
