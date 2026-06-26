import type { IconName } from '@/components/ui/Icon';

/**
 * Shared feature dataset.
 *
 * The SAME array drives the desktop Bento Grid and the mobile Accordion, which
 * is what makes cross-layout state persistence possible: both views key their
 * active/expanded state off a feature's stable `id`. `span` only affects the
 * Bento layout (uneven card sizes); the Accordion ignores it.
 */

export interface Feature {
  id: string;
  icon: IconName;
  title: string;
  summary: string;
  detail: string;
  /** Bento grid footprint on desktop. */
  span: 'sm' | 'md' | 'lg' | 'wide' | 'tall';
}

export const FEATURES: readonly Feature[] = [
  {
    id: 'pipelines',
    icon: 'cube-16-solid',
    title: 'Composable pipelines',
    summary: 'Drag-free, code-first data pipelines that version like software.',
    detail:
      'Define sources, transforms, and sinks as typed modules. Every pipeline is reproducible, diffable, and reviewable in a pull request — no brittle visual graphs to untangle.',
    span: 'lg',
  },
  {
    id: 'automation',
    icon: 'arrow-path',
    title: 'Continuous automation',
    summary: 'Event- and schedule-driven runs with automatic backfills.',
    detail:
      'Trigger on cron, webhooks, or upstream changes. Arctic backfills history, retries transient failures with exponential backoff, and guarantees exactly-once delivery.',
    span: 'sm',
  },
  {
    id: 'insights',
    icon: 'chart-pie',
    title: 'Live insights',
    summary: 'Materialized metrics that stay fresh without a warehouse rebuild.',
    detail:
      'Incremental computation keeps dashboards sub-second fresh. Define a metric once and reuse it across reports, alerts, and the API with consistent semantics.',
    span: 'tall',
  },
  {
    id: 'forecasting',
    icon: 'arrow-trending-up',
    title: 'AI forecasting',
    summary: 'Built-in models that project trends and flag anomalies.',
    detail:
      'Point a model at any metric to get confidence-banded forecasts and automatic anomaly detection — no notebooks, no MLOps pipeline to maintain.',
    span: 'md',
  },
  {
    id: 'connectors',
    icon: 'link-solid',
    title: '200+ connectors',
    summary: 'First-class integrations for every warehouse, app, and queue.',
    detail:
      'Connect Postgres, Snowflake, BigQuery, Kafka, Stripe, Salesforce, and more in a click. OAuth, secret rotation, and rate-limit handling are managed for you.',
    span: 'sm',
  },
  {
    id: 'governance',
    icon: 'cog-8-tooth',
    title: 'Governance & control',
    summary: 'Lineage, RBAC, and audit logs across every dataset.',
    detail:
      'Column-level lineage shows exactly where data came from and who touched it. Fine-grained roles and immutable audit logs keep security and compliance teams happy.',
    span: 'wide',
  },
];
