/**
 * Saarthi AI Shared Types
 * Production-Grade Instagram Automation SaaS
 */

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  role: 'admin' | 'user';
  createdAt: string;
  status: 'active' | 'suspended';
  subscriptionId: string;
}

export interface InstagramAccount {
  id: string;
  username: string;
  fullName: string;
  profilePicUrl: string;
  isConnected: boolean;
  followersCount: number;
  followingCount: number;
  connectedAt?: string;
}

export type ResourceType = 'pdf' | 'google_drive' | 'website' | 'notion' | 'file_download';

export interface ResourceItem {
  id: string;
  title: string;
  type: ResourceType;
  url: string;
  description: string;
  downloadCount: number;
  createdAt: string;
}

export interface KeywordRule {
  id: string;
  keyword: string;
  matchType: 'exact' | 'contains';
}

export interface AutomationRule {
  id: string;
  name: string;
  postId: string;
  postTitle: string;
  postThumbnail: string;
  keywords: string[]; // List of keywords that trigger this rule
  commentReplies: string[]; // List of motorized/randomized replies
  dmMessage: string; // The DM body sent to the user
  resourceId: string; // The deliverable resource linked to this rule
  isActive: boolean;
  createdAt: string;
  triggerCount: number;
  dmSentCount: number;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error';
  category: 'auth' | 'instagram' | 'automation' | 'resource' | 'billing' | 'admin';
  message: string;
  details?: string;
  ipAddress?: string;
}

export interface AnalyticsSummary {
  totalComments: number;
  totalDMs: number;
  engagementRate: number; // in percentage, e.g. 5.7%
  conversionRate: number; // dm delivered / comments count
  growthPercentage: number; // compared to last week
  chartData: {
    date: string;
    comments: number;
    dms: number;
    conversions: number;
  }[];
  topReels: {
    id: string;
    title: string;
    thumbnail: string;
    comments: number;
    dmsSent: number;
    conversionRate: number;
  }[];
}

export interface SubscriptionPlan {
  id: string;
  name: 'Free' | 'Starter' | 'Growth' | 'Enterprise';
  price: number;
  interval: 'month' | 'year';
  limits: {
    automations: number;
    commentsProcessed: number;
    dmSentLimit: number;
    resourcesUploaded: number;
  };
  features: string[];
}

export interface SubscriptionActive {
  planId: string;
  name: 'Free' | 'Starter' | 'Growth' | 'Enterprise';
  status: 'active' | 'past_due' | 'canceled';
  currentPeriodEnd: string;
  usageThisMonth: {
    automations: number;
    commentsProcessed: number;
    dmSent: number;
  };
}
