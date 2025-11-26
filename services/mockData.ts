import { Campaign, Audience, Insight } from "../types";

export const MOCK_CAMPAIGNS: Campaign[] = [
  { id: '1', name: 'Summer Sale Retargeting', status: 'ACTIVE', spend: 4500, roas: 4.2, ctr: 2.1, impressions: 150000, platform: 'Instagram', aiRiskLevel: 'Low' },
  { id: '2', name: 'Cold Traffic - Tech Enthusiasts', status: 'ACTIVE', spend: 8200, roas: 1.8, ctr: 0.9, impressions: 320000, platform: 'Facebook', aiRiskLevel: 'High' },
  { id: '3', name: 'Loyalty Program Promo', status: 'PAUSED', spend: 1200, roas: 3.5, ctr: 1.8, impressions: 45000, platform: 'Facebook', aiRiskLevel: 'Low' },
  { id: '4', name: 'New Collection Launch', status: 'ACTIVE', spend: 2100, roas: 2.9, ctr: 1.5, impressions: 89000, platform: 'Instagram', aiRiskLevel: 'Medium' },
  { id: '5', name: 'Webinar Signups', status: 'ENDED', spend: 500, roas: 0.5, ctr: 3.2, impressions: 12000, platform: 'Facebook', aiRiskLevel: 'High' },
];

export const MOCK_AUDIENCES: Audience[] = [
  { id: '1', name: 'Top 5% Spenders LAL', size: 2400000, type: 'Lookalike', status: 'Ready', description: 'Lookalike based on high value purchase events (180 days)' },
  { id: '2', name: 'Cart Abandoners 7D', size: 15000, type: 'Custom', status: 'Ready', description: 'People who added to cart but did not purchase in last 7 days' },
  { id: '3', name: 'Tech Interest Stack', size: 12000000, type: 'Interest', status: 'Populating', description: 'Interest: Technology, Gadgets, Software Engineering' },
];

export const MOCK_INSIGHTS: Insight[] = [
  { id: '1', type: 'risk', title: 'Creative Fatigue Detected', description: 'Campaign "Cold Traffic" has seen a 15% drop in CTR over the last 3 days.', impact: 'Potential $400 wasted budget daily' },
  { id: '2', type: 'opportunity', title: 'Scale "Summer Sale"', description: 'ROAS is stable at 4.2x with low frequency. Recommend increasing budget by 20%.', impact: 'Estimated +$2k Revenue' },
  { id: '3', type: 'trend', title: 'Video vs Static', description: 'Video creatives are outperforming static images by 35% CPA reduction this week.', impact: 'Shift creative strategy' },
];

export const CHART_DATA = [
  { name: 'Mon', value: 4000, value2: 2400 },
  { name: 'Tue', value: 3000, value2: 1398 },
  { name: 'Wed', value: 2000, value2: 9800 },
  { name: 'Thu', value: 2780, value2: 3908 },
  { name: 'Fri', value: 1890, value2: 4800 },
  { name: 'Sat', value: 2390, value2: 3800 },
  { name: 'Sun', value: 3490, value2: 4300 },
];
