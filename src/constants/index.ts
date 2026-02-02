// Centralized constants for scalability and maintainability

export const APP_CONFIG = {
  name: 'Link!',
  description: 'Connect Through Activities',
  version: '1.0.0'
} as const;

export const ROUTES = {
  HOME: '/',
  EXPLORE: '/explore',
  CREATE: '/create',
  PROFILE: '/profile'
} as const;

export const LABELS = {
  // Navigation
  NAV: {
    HOME: 'Home',
    EXPLORE: 'Explore',
    CREATE: 'Create',
    PROFILE: 'Profile'
  },
  
  // Activity Actions
  ACTIONS: {
    LIKE: 'Like',
    DISLIKE: 'Dislike',
    SHARE: 'Share',
    JOIN: 'Join',
    LEAVE: 'Leave',
    MANAGE: 'Manage',
    GROUP_CHAT: 'Group Chat',
    FEATURE: 'Feature',
    UNFEATURE: 'Unfeature'
  },
  
  // Form Labels
  FORMS: {
    TITLE: 'Activity Title',
    DESCRIPTION: 'Description',
    DATE: 'Date',
    TIME: 'Time',
    LOCATION: 'Location',
    CATEGORY: 'Category',
    SKILL_LEVEL: 'Skill Level',
    MAX_PARTICIPANTS: 'Max Participants',
    TAGS: 'Tags',
    BIO: 'Bio',
    CATEGORIES_OF_INTEREST: 'Categories of Interest'
  },
  
  // Placeholders
  PLACEHOLDERS: {
    SEARCH: 'Search activities, hosts, or tags...',
    TITLE: 'Enter a catchy title for your activity',
    DESCRIPTION: 'Describe what participants can expect from this activity',
    LOCATION: 'Enter city or location...',
    MAX_PARTICIPANTS: 'Max participants',
    BIO: 'Tell us about yourself...',
    TAG: 'Add a tag and press Enter'
  },
  
  // Buttons
  BUTTONS: {
    CREATE_ACTIVITY: 'Create Activity',
    EXPLORE_ACTIVITIES: 'Explore Activities',
    EDIT_PROFILE: 'Edit Profile',
    SAVE: 'Save',
    CANCEL: 'Cancel',
    CLEAR_ALL: 'Clear All',
    CLEAR_FILTERS: 'Clear Filters',
    ADD: 'Add',
    VIEW_ACTIVITY: 'View Activity'
  },
  
  // Messages
  MESSAGES: {
    LOADING: 'Loading...',
    NO_ACTIVITIES: 'No activities found',
    NO_HOSTED: 'No hosted activities yet',
    NO_JOINED: 'No joined activities yet',
    ACTIVITY_CREATED: 'Activity created successfully!',
    PROFILE_UPDATED: 'Profile updated successfully!',
    USER_NOT_FOUND: 'User not found',
    ERROR_LOADING: 'Error loading data'
  },
  
  // Headers
  HEADERS: {
    EXPLORE: 'Explore Activities',
    CREATE: 'Create New Activity',
    PROFILE: 'Profile',
    FEATURED_ACTIVITY: 'Featured Activity',
    MY_ACTIVITIES: 'My Activities',
    HOSTED: 'Hosted',
    JOINED: 'Joined',
    CATEGORIES: 'Categories',
    SKILL_LEVELS: 'Skill Levels',
    LOCATION: 'Location',
    MAX_PARTICIPANTS: 'Max Participants',
    RECOMMENDED: 'Recommended for You'
  },
  
  // Descriptions
  DESCRIPTIONS: {
    EXPLORE_SUBTITLE: 'Discover amazing activities happening around you',
    CREATE_SUBTITLE: 'Share your passion and connect with others through amazing activities',
    PRIVATE_ACTIVITY: 'Private activities are only visible to invited participants',
    TAGS_HELP: 'Add relevant tags to help others discover your activity'
  }
} as const;

export const SUGGESTION_TYPES = {
  RECOMMENDED: 'recommended',
  TRY_SOMETHING_NEW: 'try_something_new',
  CATEGORY_BASED: 'category_based'
} as const;

export const SUGGESTION_LABELS = {
  [SUGGESTION_TYPES.RECOMMENDED]: {
    title: 'Recommended for You',
    description: 'Based on your interest in outdoor activities',
    reason: 'You enjoy outdoor sports and fitness activities'
  },
  [SUGGESTION_TYPES.TRY_SOMETHING_NEW]: {
    title: 'Try Something New',
    description: 'Expand your horizons with this unique experience',
    reason: 'You haven\'t tried art activities recently'
  },
  [SUGGESTION_TYPES.CATEGORY_BASED]: {
    title: 'Because you like Technology',
    description: 'Similar to your tech interests',
    reason: 'Based on your technology and gaming preferences'
  }
} as const;

export const CATEGORY_LABELS: Record<string, string> = {
  sports: 'Sports',
  outdoor: 'Outdoor',
  culture: 'Culture',
  food: 'Food',
  technology: 'Technology',
  music: 'Music',
  art: 'Art',
  education: 'Education',
  social: 'Social',
  fitness: 'Fitness',
  gaming: 'Gaming',
  travel: 'Travel',
  business: 'Business',
  volunteering: 'Volunteering',
  other: 'Other'
} as const;

export const SKILL_LEVEL_LABELS: Record<string, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
  all_levels: 'All Levels'
} as const;

export const VALIDATION_MESSAGES = {
  REQUIRED: 'This field is required',
  INVALID_DATE: 'Date cannot be in the past',
  MIN_PARTICIPANTS: 'Must have at least 1 participant',
  MAX_PARTICIPANTS: 'Cannot exceed 100 participants',
  INVALID_EMAIL: 'Please enter a valid email address',
  PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
  PASSWORDS_DONT_MATCH: 'Passwords do not match'
} as const;

export const API_ENDPOINTS = {
  ACTIVITIES: '/api/activities',
  USERS: '/api/users',
  AUTH: '/api/auth',
  UPLOAD: '/api/upload'
} as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100
} as const;

export const ANIMATIONS = {
  DURATION: {
    FAST: 200,
    NORMAL: 300,
    SLOW: 500
  },
  EASING: {
    EASE_OUT: 'ease-out',
    EASE_IN: 'ease-in',
    EASE_IN_OUT: 'ease-in-out'
  }
} as const; 