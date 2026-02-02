// Template types for reusable banner system

export type BannerType = 
  | 'recommended' 
  | 'try_something_new' 
  | 'category_based'
  | 'promotion'
  | 'announcement'
  | 'warning';

export interface BannerConfig {
  icon: string;
  gradient: string;
  title: string;
  description: string;
  actionText: string;
  priority: number;
  activityId?: string;
  reason?: string;
}

export interface TemplateBannerProps {
  type: BannerType;
  config?: Partial<BannerConfig> & {
    activityId?: string;
    reason?: string;
  };
  onClick?: (activityId: string) => void;
  className?: string;
  priority?: number;
}

export interface BannerTemplate {
  id: string;
  type: BannerType;
  config: BannerConfig;
  conditions?: BannerConditions;
  priority: number;
  isActive: boolean;
}

export interface BannerConditions {
  userCategories?: string[];
  userLocation?: string;
  userActivity?: string[];
  timeOfDay?: 'morning' | 'afternoon' | 'evening' | 'night';
  dayOfWeek?: number[];
  userLevel?: 'beginner' | 'intermediate' | 'advanced';
}

export interface TemplateConfig {
  banners: BannerTemplate[];
  defaultConfig: Record<BannerType, BannerConfig>;
  conditions: BannerConditions;
} 