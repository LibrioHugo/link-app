# Link! - Activity-Based Social App

Link! is a scalable activity-based social application that connects users through shared activities and experiences. Built with React, TypeScript, and modern web technologies, it's designed for backend integration and scalability.

## 🚀 Features

### Core Functionality
- **Activity Discovery**: Browse and search activities with advanced filtering
- **Activity Creation**: Comprehensive form for creating new activities
- **User Profiles**: Manage bio, interests, and featured activities
- **Dynamic Actions**: Context-aware action buttons based on user relationship to activities
- **Suggestion System**: Personalized activity recommendations

### Activity Management
- **Hosted Activities**: Manage, group chat, and share activities you host
- **Joined Activities**: Group chat, leave, and share activities you've joined
- **Open Activities**: Like, dislike, and share activities you can join
- **Featured Activities**: Highlight your favorite activities on your profile

### Advanced Features
- **Location-based Discovery**: Find activities near you
- **Category Filtering**: Filter by activity categories and skill levels
- **Real-time Updates**: Mock data service ready for backend integration
- **Responsive Design**: Beautiful UI that works on all devices

## 🏗️ Architecture

### Data Structures
The app uses scalable TypeScript interfaces designed for backend integration:

```typescript
interface Activity {
  id: string;
  title: string;
  description: string;
  date: Date;
  time: string;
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
```

### Component Structure
- **Central Components Library**: All reusable components stored in `/src/components/`
- **Page Components**: Each major feature has its own page component
- **Service Layer**: Mock data service ready for backend API integration
- **Type Safety**: Comprehensive TypeScript types for all data structures

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── ActivityCard/    # Activity display component
│   └── SuggestionBanner/ # Dynamic suggestion banners
├── pages/               # Page components
│   ├── Explore/         # Activity discovery page
│   ├── CreateActivity/  # Activity creation form
│   └── Profile/         # User profile management
├── services/            # Data services
│   └── mockData.ts      # Mock data for development
├── types/               # TypeScript type definitions
│   └── index.ts         # All app types and interfaces
└── App.tsx             # Main app component with routing
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue gradient (#667eea to #764ba2)
- **Success**: Green (#10b981)
- **Warning**: Orange (#f59e0b)
- **Error**: Red (#ef4444)
- **Neutral**: Gray scale (#f8fafc to #1e293b)

### Components
- **ActivityCard**: Displays activity information with dynamic action footers
- **SuggestionBanner**: Personalized activity recommendations
- **Form Components**: Consistent styling across all forms
- **Navigation**: Responsive navigation with mobile support

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd link-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔧 Development

### Available Scripts
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

### Adding New Features
1. **Create Types**: Add new interfaces to `/src/types/index.ts`
2. **Add Components**: Create reusable components in `/src/components/`
3. **Create Pages**: Add new pages in `/src/pages/`
4. **Update Routing**: Add routes in `App.tsx`

### Backend Integration
The app is designed for easy backend integration:

1. **Replace MockDataService**: Update service methods to call your API
2. **Add Authentication**: Implement user authentication and session management
3. **Real-time Features**: Add WebSocket connections for live updates
4. **File Upload**: Implement image upload for profile pictures and activity images

## 📱 Pages

### Home Page (`/`)
- Hero section with call-to-action buttons
- Feature highlights
- Statistics showcase

### Explore Page (`/explore`)
- Activity discovery with advanced filters
- Search functionality
- Category and skill level filtering
- Location-based filtering

### Create Activity Page (`/create`)
- Comprehensive activity creation form
- Form validation
- Category and skill level selection
- Tag management
- Location selection

### Profile Page (`/profile`)
- User profile management
- Bio editing
- Categories of interest
- Featured activity selection
- Hosted and joined activities tabs

## 🎯 Key Features

### Dynamic Action Footers
Activity cards show different actions based on user relationship:
- **Open Activities**: Like, dislike, share
- **Hosted Activities**: Manage, group chat, share
- **Joined Activities**: Group chat, leave, share

### Suggestion System
- **Recommended**: Based on user interests
- **Try Something New**: Expand user horizons
- **Category-based**: Similar to user preferences

### Scalable Data Structures
- **Optimized for Performance**: Efficient data models
- **Backend Ready**: Easy API integration
- **Type Safe**: Comprehensive TypeScript types
- **Extensible**: Easy to add new features

## 🔮 Future Enhancements

### Planned Features
- **Real-time Chat**: Group chat functionality
- **Push Notifications**: Activity reminders and updates
- **Social Features**: Friend system and activity sharing
- **Advanced Search**: AI-powered activity recommendations
- **Mobile App**: React Native version

### Technical Improvements
- **State Management**: Redux or Zustand for complex state
- **Caching**: React Query for API data caching
- **Testing**: Comprehensive test coverage
- **Performance**: Code splitting and lazy loading
- **Accessibility**: WCAG compliance improvements

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code examples

---

**Built with ❤️ using React, TypeScript, and modern web technologies**
