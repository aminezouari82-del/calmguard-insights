
import { MetricData, HeatmapRow, InterventionWeek, Trigger, EfficacyItem } from './types';

export const METRICS: MetricData[] = [
  {
    label: 'Intervention Success Rate',
    value: '94.2%',
    trend: '+12% vs last month',
    trendType: 'positive',
    subtext: 'Prevented meltdowns after alerts',
    icon: 'CheckCircle',
    color: 'emerald'
  },
  {
    label: 'Baseline Adaptation',
    value: 'High Accuracy',
    trend: 'Stabilizing',
    trendType: 'neutral',
    subtext: 'Model personalized for 42 days',
    icon: 'Brain',
    color: 'pink'
  },
  {
    label: 'Average Daily Warnings',
    value: '2.4',
    trend: '-5% vs last month',
    trendType: 'positive',
    subtext: 'Peak stress occurrences per day',
    icon: 'AlertTriangle',
    color: 'amber'
  },
  {
    label: 'Avg. Prediction Lead Time',
    value: '12.5m',
    trend: '8m early',
    trendType: 'positive',
    subtext: 'Advance notice before escalation',
    icon: 'Timer',
    color: 'blue'
  }
];

export const HEATMAP_DATA: HeatmapRow[] = [
  { activity: 'Circle Time', scores: [0, 1, 0, 0, 0, 0] },
  { activity: 'Independent Work', scores: [0, 2, 1, 1, 0, 0] },
  { activity: 'Lunch / Transitions', scores: [0, 0, 2, 2, 0, 0] },
  { activity: 'Physical Play', scores: [1, 1, 0, 0, 0, 1] },
  { activity: 'Group Interaction', scores: [0, 2, 1, 0, 1, 0] }
];

export const INTERVENTION_STATS: InterventionWeek[] = [
  { name: 'Week 1', early: 80, reactive: 20 },
  { name: 'Week 2', early: 85, reactive: 15 },
  { name: 'Week 3', early: 92, reactive: 8 },
  { name: 'Week 4', early: 96, reactive: 4 }
];

export const TRIGGERS: Trigger[] = [
  {
    title: 'Loud Transitions',
    description: '72% of alerts correlate with cafeteria & hallway noise.',
    icon: 'Volume2'
  },
  {
    title: 'Schedule Variations',
    description: 'Substitute teachers increase stress sensitivity by 40%.',
    icon: 'Calendar'
  },
  {
    title: 'Unstructured Play',
    description: 'End of recess shows consistent physiological buildup.',
    icon: 'Users'
  }
];

export const EFFICACY: EfficacyItem[] = [
  { name: 'Deep Pressure Vest', status: 'Highly Effective' },
  { name: 'Sensory Swing', status: 'Highly Effective' },
  { name: 'Verbal Reassurance', status: 'Mixed' },
  { name: 'Visual Schedules', status: 'Improving' }
];
