// Core data types for the activity-based social app

export interface User {
  id: string;
  username: string;
  email: string;
  bio: string;
  profilePicture: string;
  categoriesOfInterest: ActivityCategory[];
  featuredActivityId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  date: Date;
  time: string; // HH:mm format
  location: Location;
  category: ActivityCategory;
  skillLevel?: SkillLevel;
  maxParticipants: number;
  currentParticipants: number;
  hostId: string;
  host: User;
  participants: User[];
  tags: string[];
  isPrivate: boolean;
  status: ActivityStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  country: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
}

export enum ActivityCategory {
  SPORTS = 'sports',
  OUTDOOR = 'outdoor',
  CULTURE = 'culture',
  FOOD = 'food',
  TECHNOLOGY = 'technology',
  MUSIC = 'music',
  ART = 'art',
  EDUCATION = 'education',
  SOCIAL = 'social',
  FITNESS = 'fitness',
  GAMING = 'gaming',
  TRAVEL = 'travel',
  BUSINESS = 'business',
  VOLUNTEERING = 'volunteering',
  OTHER = 'other'
}

export enum SkillLevel {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced',
  ALL_LEVELS = 'all_levels'
}

export enum ActivityStatus {
  UPCOMING = 'upcoming',
  ONGOING = 'ongoing',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export interface ActivityCardProps {
  activity: Activity;
  user: User;
  onAction: (action: ActivityAction, activityId: string) => void;
  isHosted?: boolean;
  isJoined?: boolean;
}

export enum ActivityAction {
  LIKE = 'like',
  DISLIKE = 'dislike',
  SHARE = 'share',
  JOIN = 'join',
  LEAVE = 'leave',
  MANAGE = 'manage',
  GROUP_CHAT = 'group_chat'
}

export interface FilterOptions {
  location?: string;
  distance?: number; // in kilometers
  category?: ActivityCategory[];
  skillLevel?: SkillLevel[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  maxParticipants?: number;
}

export interface SuggestionBanner {
  id: string;
  type: 'recommended' | 'try_something_new' | 'category_based';
  title: string;
  description: string;
  activityId: string;
  reason: string;
  priority: number;
}

export interface ChatMessage {
  id: string;
  activityId: string;
  userId: string;
  user: User;
  message: string;
  timestamp: Date;
}

export interface ActivityGroup {
  id: string;
  activityId: string;
  participants: User[];
  messages: ChatMessage[];
  createdAt: Date;
}

// API Response types for backend integration
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Search and Discovery types
export interface SearchFilters {
  query?: string;
  location?: string;
  radius?: number;
  categories?: ActivityCategory[];
  skillLevels?: SkillLevel[];
  dateFrom?: Date;
  dateTo?: Date;
  maxParticipants?: number;
  isPrivate?: boolean;
}

export interface DiscoveryRecommendation {
  id: string;
  type: 'personalized' | 'trending' | 'nearby' | 'category_based';
  activities: Activity[];
  reason: string;
  confidence: number;
} 