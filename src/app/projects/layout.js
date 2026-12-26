export const metadata = {
  title: 'Projects',
  description:
    'Explore Roni Altshuler’s GitHub repositories for sports forecasting and music analysis, including model evaluations and a tennis example with synthetic data.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Projects · Roni Altshuler',
    description:
      'Explore public repositories for sports forecasting and music analysis, with source code, methods and evaluation results.',
    url: '/projects',
  },
};

export default function ProjectsLayout({ children }) {
  return children;
}
