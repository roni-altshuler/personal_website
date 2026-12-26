import { GITHUB_URL } from './site';

export const PROJECTS = [
  {
    name: 'f1_predictions',
    displayName: 'RaceIQ (Formula 1)',
    legacyAnchor: 'motorsportverse',
    description: 'Explore the 2026 Austrian and Italian Grands Prix with circuit maps, estimated elevation profiles and tyre notes.',
    evidence: 'Compare podium finishers, pole times and fastest laps. View session schedules in local time or UTC. No live timing or verified winner forecasts.',
  },
  {
    name: 'nba_predictor',
    displayName: 'Hardwood',
    description: 'Compare scoring, rebounding and assist leaders across all five games of the 2026 NBA Finals.',
    evidence: 'Two roster snapshots show the San Antonio Spurs on December 20 and the New York Knicks on December 23, 2026.',
  },
  {
    name: 'mlb_predictor',
    displayName: 'Diamond',
    description: 'Browse box scores and lineups for all 26 regular-season games between the Yankees and Red Sox in 2024 and 2025.',
    evidence: 'Compare each team’s prior form using results through two days before the game. This MLB archive offers no live forecasts.',
  },
  {
    name: 'nhl_predictor',
    displayName: 'Blue Line',
    description: 'Explore 2,713 NHL games from the 2017-18 and 2018-19 seasons, including the playoffs.',
    evidence: 'Check team records on a chosen date and follow a playoff series game by game. The archive offers no live forecasts.',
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
    description: 'Explore NFL and college football forecasts, compare matchups and simulate playoff paths.',
    evidence: 'The 2026 NFL schedule shows confirmed Week 17 kickoffs and marks Week 18 times as TBD. Forecast links flag games without a confirmed start.',
  },
  {
    name: 'soccer_predictor',
    displayName: 'Pitchverse',
    description: 'Compare lineups for 207 players across seven match sheets from Germany’s top two soccer divisions in 2022/23.',
    evidence: 'Only the Köln vs. Bayern match has a shot map. It plots 21 shots and shows the expected goals (xG) value of each attempt.',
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
