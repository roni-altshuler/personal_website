import { GITHUB_URL } from './site';

export const PROJECTS = [
  {
    name: 'f1_predictions',
    displayName: 'RaceIQ (Formula 1)',
    legacyAnchor: 'motorsportverse',
    description: 'Explore interactive circuit maps and estimated elevation profiles for selected 2026 Grand Prix venues.',
    evidence: 'Replay a fictional race or compare one-stop and two-stop plans in the pit strategy lab. RaceIQ has no verified race-winner forecasts.',
  },
  {
    name: 'nba_predictor',
    displayName: 'Hardwood',
    description: 'I built an NBA model for game probabilities and a dashboard for season simulations.',
    evidence: 'By 25 December 2026, the first eligible forecasts had picked 273 of 453 winners. Ten weeks of results were inconclusive against Elo.',
  },
  {
    name: 'march_madness_predictor',
    displayName: 'March Lab',
    description: 'I built an interactive NCAA tournament bracket using seed history. The 2027 field awaits announcement.',
    evidence: 'In a replay of 377 games, the seed model picked 269 winners given the actual matchups, or 239 when earlier picks determined who advanced.',
  },
  {
    name: 'nfl_predictor',
    displayName: 'Gridiron',
    description: 'I built tools for exploring NFL and college football forecasts, testing matchups and following playoff paths.',
    evidence: 'In a historical replay of 5,834 NFL games, the margin model beat the home win rate baseline. Elo scored slightly better.',
  },
  {
    name: 'soccer_predictor',
    displayName: 'Pitchverse',
    description: 'I connected soccer match probabilities to league projections and interactive knockout brackets.',
    evidence: 'The model trailed market prices in a historical test of 5,237 matches. As of 25 December 2026, Matchday had no verified hit rate.',
  },
  {
    name: 'SongAnalyzer',
    displayName: 'SongAnalyzer',
    description: 'I combined lyrics analysis with audio features calculated in the browser to help listeners explore songs.',
    evidence: 'Mood estimates are exploratory. The project documents how language models and keyword analysis contribute to each estimate.',
  },
  {
    name: 'tennis_predictor',
    displayName: 'Tennis Predictor',
    description: 'Compare overall Elo with a blend of overall and surface ratings by changing the court or editing a rating.',
    evidence: 'All players and ratings are fictional. This demonstration uses synthetic data and has no real-world accuracy record.',
  },
].map(project => ({ ...project, link: `${GITHUB_URL}/${project.name}` }));
