
export interface MetricData {
  label: string;
  value: string;
  trend: string;
  trendType: 'positive' | 'negative' | 'neutral';
  subtext: string;
  icon: string;
  color: string;
}

export interface HeatmapRow {
  activity: string;
  scores: number[]; // 0: Calm, 1: Mod, 2: Peak
}

export interface InterventionWeek {
  name: string;
  early: number;
  reactive: number;
}

export interface Trigger {
  title: string;
  description: string;
  icon: string;
}

export interface EfficacyItem {
  name: string;
  status: 'Highly Effective' | 'Mixed' | 'Improving';
}
