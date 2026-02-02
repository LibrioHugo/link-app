import { 
  User, 
  Activity, 
  Location, 
  ActivityCategory, 
  SkillLevel, 
  ActivityStatus,
  SuggestionBanner,
  DiscoveryRecommendation
} from '../types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    username: 'sarah_adventurer',
    email: 'sarah@example.com',
    bio: 'Passionate outdoor enthusiast and rock climbing instructor. Always looking for new adventures!',
    profilePicture: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    categoriesOfInterest: [ActivityCategory.OUTDOOR, ActivityCategory.SPORTS, ActivityCategory.FITNESS],
    featuredActivityId: '1',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    username: 'mike_tech',
    email: 'mike@example.com',
    bio: 'Software engineer by day, board game enthusiast by night. Love connecting people through technology.',
    profilePicture: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    categoriesOfInterest: [ActivityCategory.TECHNOLOGY, ActivityCategory.GAMING, ActivityCategory.SOCIAL],
    featuredActivityId: '3',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10')
  },
  {
    id: '3',
    username: 'emma_artist',
    email: 'emma@example.com',
    bio: 'Visual artist and art teacher. Passionate about bringing creativity to the community.',
    profilePicture: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    categoriesOfInterest: [ActivityCategory.ART, ActivityCategory.CULTURE, ActivityCategory.EDUCATION],
    featuredActivityId: '2',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20')
  },
  {
    id: '4',
    username: 'david_chef',
    email: 'david@example.com',
    bio: 'Professional chef and food blogger. Love sharing culinary experiences and teaching cooking classes.',
    profilePicture: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    categoriesOfInterest: [ActivityCategory.FOOD, ActivityCategory.SOCIAL, ActivityCategory.CULTURE],
    featuredActivityId: '4',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05')
  }
];

// Mock Locations
export const mockLocations: Location[] = [
  {
    id: '1',
    name: 'Central Park',
    address: 'Central Park West',
    city: 'New York',
    state: 'NY',
    country: 'USA',
    coordinates: {
      latitude: 40.7829,
      longitude: -73.9654
    }
  },
  {
    id: '2',
    name: 'Brooklyn Art Gallery',
    address: '123 Williamsburg St',
    city: 'Brooklyn',
    state: 'NY',
    country: 'USA',
    coordinates: {
      latitude: 40.7182,
      longitude: -73.9584
    }
  },
  {
    id: '3',
    name: 'Tech Hub Co-working',
    address: '456 Innovation Ave',
    city: 'Manhattan',
    state: 'NY',
    country: 'USA',
    coordinates: {
      latitude: 40.7589,
      longitude: -73.9851
    }
  },
  {
    id: '4',
    name: 'Riverside Park',
    address: 'Riverside Drive',
    city: 'New York',
    state: 'NY',
    country: 'USA',
    coordinates: {
      latitude: 40.7870,
      longitude: -73.9754
    }
  }
];

// Mock Activities
export const mockActivities: Activity[] = [
  {
    id: '1',
    title: 'Morning Rock Climbing Session',
    description: 'Join us for an exciting morning of rock climbing at Central Park. Perfect for beginners and intermediate climbers. Equipment provided!',
    date: new Date('2024-02-15'),
    time: '08:00',
    location: mockLocations[0],
    category: ActivityCategory.SPORTS,
    skillLevel: SkillLevel.INTERMEDIATE,
    maxParticipants: 8,
    currentParticipants: 5,
    hostId: '1',
    host: mockUsers[0],
    participants: [mockUsers[1], mockUsers[2]],
    tags: ['rock climbing', 'outdoor', 'fitness', 'morning'],
    isPrivate: false,
    status: ActivityStatus.UPCOMING,
    createdAt: new Date('2024-01-25'),
    updatedAt: new Date('2024-01-25')
  },
  {
    id: '2',
    title: 'Art Workshop: Watercolor Basics',
    description: 'Learn the fundamentals of watercolor painting in this hands-on workshop. All materials included. No experience necessary!',
    date: new Date('2024-02-10'),
    time: '14:00',
    location: mockLocations[1],
    category: ActivityCategory.ART,
    skillLevel: SkillLevel.BEGINNER,
    maxParticipants: 12,
    currentParticipants: 8,
    hostId: '3',
    host: mockUsers[2],
    participants: [mockUsers[0], mockUsers[1]],
    tags: ['art', 'watercolor', 'workshop', 'creative'],
    isPrivate: false,
    status: ActivityStatus.UPCOMING,
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20')
  },
  {
    id: '3',
    title: 'Board Game Night: Strategy Games',
    description: 'Join us for an evening of strategic board games! We\'ll be playing Catan, Ticket to Ride, and more. Snacks provided.',
    date: new Date('2024-02-12'),
    time: '19:00',
    location: mockLocations[2],
    category: ActivityCategory.GAMING,
    skillLevel: SkillLevel.ALL_LEVELS,
    maxParticipants: 15,
    currentParticipants: 10,
    hostId: '2',
    host: mockUsers[1],
    participants: [mockUsers[0], mockUsers[3]],
    tags: ['board games', 'strategy', 'social', 'evening'],
    isPrivate: false,
    status: ActivityStatus.UPCOMING,
    createdAt: new Date('2024-01-22'),
    updatedAt: new Date('2024-01-22')
  },
  {
    id: '4',
    title: 'Cooking Class: Italian Pasta Making',
    description: 'Learn to make authentic Italian pasta from scratch! We\'ll make different shapes and sauces. Wine tasting included.',
    date: new Date('2024-02-18'),
    time: '16:00',
    location: mockLocations[3],
    category: ActivityCategory.FOOD,
    skillLevel: SkillLevel.INTERMEDIATE,
    maxParticipants: 10,
    currentParticipants: 6,
    hostId: '4',
    host: mockUsers[3],
    participants: [mockUsers[0], mockUsers[2]],
    tags: ['cooking', 'italian', 'pasta', 'wine'],
    isPrivate: false,
    status: ActivityStatus.UPCOMING,
    createdAt: new Date('2024-01-28'),
    updatedAt: new Date('2024-01-28')
  },
  {
    id: '5',
    title: 'Yoga in the Park',
    description: 'Start your day with a refreshing yoga session in the beautiful surroundings of Riverside Park. All levels welcome.',
    date: new Date('2024-02-14'),
    time: '07:00',
    location: mockLocations[3],
    category: ActivityCategory.FITNESS,
    skillLevel: SkillLevel.ALL_LEVELS,
    maxParticipants: 20,
    currentParticipants: 15,
    hostId: '1',
    host: mockUsers[0],
    participants: [mockUsers[2], mockUsers[3]],
    tags: ['yoga', 'morning', 'fitness', 'outdoor'],
    isPrivate: false,
    status: ActivityStatus.UPCOMING,
    createdAt: new Date('2024-01-30'),
    updatedAt: new Date('2024-01-30')
  }
];

// Mock Suggestion Banners
export const mockSuggestionBanners: SuggestionBanner[] = [
  {
    id: '1',
    type: 'recommended',
    title: 'Recommended for You',
    description: 'Based on your interest in outdoor activities',
    activityId: '1',
    reason: 'You enjoy outdoor sports and fitness activities',
    priority: 1
  },
  {
    id: '2',
    type: 'try_something_new',
    title: 'Try Something New',
    description: 'Expand your horizons with this unique experience',
    activityId: '2',
    reason: 'You haven\'t tried art activities recently',
    priority: 2
  },
  {
    id: '3',
    type: 'category_based',
    title: 'Because you like Technology',
    description: 'Similar to your tech interests',
    activityId: '3',
    reason: 'Based on your technology and gaming preferences',
    priority: 3
  }
];

// Mock Discovery Recommendations
export const mockDiscoveryRecommendations: DiscoveryRecommendation[] = [
  {
    id: '1',
    type: 'personalized',
    activities: [mockActivities[0], mockActivities[4]],
    reason: 'Based on your fitness and outdoor interests',
    confidence: 0.85
  },
  {
    id: '2',
    type: 'trending',
    activities: [mockActivities[2], mockActivities[3]],
    reason: 'Popular activities in your area',
    confidence: 0.72
  },
  {
    id: '3',
    type: 'nearby',
    activities: [mockActivities[1], mockActivities[4]],
    reason: 'Activities happening near you',
    confidence: 0.68
  }
];

// Mock data service functions for backend integration
export class MockDataService {
  static async getActivities(filters?: any): Promise<Activity[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockActivities;
  }

  static async getActivityById(id: string): Promise<Activity | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockActivities.find(activity => activity.id === id) || null;
  }

  static async getUserById(id: string): Promise<User | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockUsers.find(user => user.id === id) || null;
  }

  static async getSuggestionBanners(userId: string): Promise<SuggestionBanner[]> {
    await new Promise(resolve => setTimeout(resolve, 150));
    return mockSuggestionBanners;
  }

  static async getDiscoveryRecommendations(userId: string): Promise<DiscoveryRecommendation[]> {
    await new Promise(resolve => setTimeout(resolve, 250));
    return mockDiscoveryRecommendations;
  }

  static async joinActivity(activityId: string, userId: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return true;
  }

  static async leaveActivity(activityId: string, userId: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return true;
  }

  static async createActivity(activity: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'>): Promise<Activity> {
    await new Promise(resolve => setTimeout(resolve, 800));
    const newActivity: Activity = {
      ...activity,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    return newActivity;
  }
} 