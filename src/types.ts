export type Category = 
  | 'PRODUCT RESEARCH'
  | 'MARKETING STRATEGY'
  | 'COPYWRITING'
  | 'ADS'
  | 'CONTENT'
  | 'VIDEO'
  | 'EMAIL'
  | 'FUNNEL';

export interface Task {
  id: string;
  name: string;
  category: Category;
}

export const TASKS: Task[] = [
  { id: 'product-ideas', name: 'Product Ideas', category: 'PRODUCT RESEARCH' },
  { id: 'market-analysis', name: 'Market Analysis', category: 'PRODUCT RESEARCH' },
  { id: 'competitor-insights', name: 'Competitor Insights', category: 'PRODUCT RESEARCH' },
  { id: 'customer-persona', name: 'Customer Persona', category: 'PRODUCT RESEARCH' },
  { id: 'customer-problems', name: 'Customer Problems & Desires', category: 'PRODUCT RESEARCH' },
  
  { id: 'usp', name: 'Unique Selling Proposition', category: 'MARKETING STRATEGY' },
  { id: 'marketing-angles', name: 'Marketing Angles', category: 'MARKETING STRATEGY' },
  { id: 'branding-ideas', name: 'Branding Ideas', category: 'MARKETING STRATEGY' },
  { id: 'pricing-strategy', name: 'Pricing Strategy', category: 'MARKETING STRATEGY' },
  { id: 'positioning-strategy', name: 'Positioning Strategy', category: 'MARKETING STRATEGY' },
  
  { id: 'headlines', name: 'Headlines', category: 'COPYWRITING' },
  { id: 'taglines', name: 'Taglines', category: 'COPYWRITING' },
  { id: 'cta', name: 'Call-to-Action', category: 'COPYWRITING' },
  { id: 'product-descriptions', name: 'Product Descriptions', category: 'COPYWRITING' },
  { id: 'sales-copy', name: 'Sales Copy', category: 'COPYWRITING' },
  
  { id: 'facebook-ads', name: 'Facebook Ads', category: 'ADS' },
  { id: 'google-ads', name: 'Google Ads', category: 'ADS' },
  { id: 'tiktok-ads', name: 'TikTok Ads', category: 'ADS' },
  { id: 'ad-hooks', name: 'Advertising Hooks', category: 'ADS' },
  
  { id: 'content-ideas', name: 'Content Ideas', category: 'CONTENT' },
  { id: 'instagram-captions', name: 'Instagram Captions', category: 'CONTENT' },
  { id: 'tiktok-captions', name: 'TikTok Captions', category: 'CONTENT' },
  { id: 'blog-titles', name: 'Blog Titles', category: 'CONTENT' },
  { id: 'blog-outlines', name: 'Blog Outlines', category: 'CONTENT' },
  
  { id: 'tiktok-scripts', name: 'TikTok Scripts', category: 'VIDEO' },
  { id: 'reels-scripts', name: 'Reels Scripts', category: 'VIDEO' },
  { id: 'youtube-scripts', name: 'YouTube Scripts', category: 'VIDEO' },
  { id: 'video-hooks', name: 'Short Video Hooks', category: 'VIDEO' },
  
  { id: 'marketing-emails', name: 'Marketing Emails', category: 'EMAIL' },
  { id: 'email-sequences', name: 'Email Sequences', category: 'EMAIL' },
  { id: 'newsletters', name: 'Newsletters', category: 'EMAIL' },
  { id: 'subject-lines', name: 'Subject Lines', category: 'EMAIL' },
  
  { id: 'landing-page', name: 'Landing Page Structure', category: 'FUNNEL' },
  { id: 'sales-page', name: 'Sales Page Structure', category: 'FUNNEL' },
  { id: 'lead-magnet', name: 'Lead Magnet Ideas', category: 'FUNNEL' },
  { id: 'upsell-ideas', name: 'Upsell Ideas', category: 'FUNNEL' },
];
