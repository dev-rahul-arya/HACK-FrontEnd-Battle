/** Social-proof content. Logos/metrics use text + provided icons only. */

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: 't1',
    quote:
      'We replaced three internal tools with Arctic and cut pipeline maintenance from days to minutes. It feels like infrastructure that finally respects engineers.',
    author: 'Maya Chen',
    role: 'VP of Data',
    company: 'Northwind',
  },
  {
    id: 't2',
    quote:
      'The forecasting models caught a revenue anomaly 36 hours before our old dashboards would have. That alone paid for the year.',
    author: 'Daniel Okafor',
    role: 'Head of Analytics',
    company: 'Lumen Pay',
  },
  {
    id: 't3',
    quote:
      'Lineage and audit logs out of the box meant our SOC 2 review was the smoothest we have ever run. Security signed off in a week.',
    author: 'Priya Nair',
    role: 'Staff Platform Engineer',
    company: 'Vantage',
  },
];

export interface Stat {
  id: string;
  value: string;
  label: string;
}

/** Headline metrics — phrased as strings; not part of the pricing matrix. */
export const STATS: readonly Stat[] = [
  { id: 's1', value: '12M+', label: 'pipelines run weekly' },
  { id: 's2', value: '99.99%', label: 'platform uptime' },
  { id: 's3', value: '40ms', label: 'median query latency' },
  { id: 's4', value: '4.9/5', label: 'average customer rating' },
];
