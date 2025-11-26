export interface Campaign {
  id: string;
  name: string;
  status: 'ACTIVE' | 'PAUSED' | 'ENDED';
  spend: number;
  roas: number;
  ctr: number;
  impressions: number;
  platform: 'Facebook' | 'Instagram';
  aiRecommendation?: string;
  aiRiskLevel?: 'Low' | 'Medium' | 'High';
}

export interface Audience {
  id: string;
  name: string;
  size: number;
  type: 'Lookalike' | 'Interest' | 'Custom';
  status: 'Ready' | 'Populating';
  description: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  value2?: number;
}

export interface Insight {
  id: string;
  type: 'opportunity' | 'risk' | 'trend';
  title: string;
  description: string;
  impact: string;
  action?: string;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  CAMPAIGNS = 'CAMPAIGNS',
  AUDIENCES = 'AUDIENCES',
  REPORTS = 'REPORTS',
  INSIGHTS = 'INSIGHTS',
  SETTINGS = 'SETTINGS',
}

export interface UserSettings {
  agencyName: string;
  logoUrl: string | null;
  fbAppId: string;
  fbAppSecret: string;
  fbAccessToken: string;
  sqlHost: string;
  sqlUser: string;
  sqlPass: string;
  sqlDb: string;
  geminiApiKey: string;
  theme: 'light' | 'dark';
}
