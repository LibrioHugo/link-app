import React, { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Users, Calendar, Clock } from 'lucide-react';
import { Activity, ActivityCategory, SkillLevel, FilterOptions, ActivityAction } from '../../types';
import { MockDataService } from '../../services/mockData';
import ActivityCard from '../../components/ActivityCard/ActivityCard';
import './Explore.css';

const Explore: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [filteredActivities, setFilteredActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({});
  const [currentUser] = useState({ id: '1', username: 'sarah_adventurer' }); // Mock current user

  useEffect(() => {
    loadActivities();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [activities, searchQuery, filters]);

  const loadActivities = async () => {
    try {
      setLoading(true);
      const data = await MockDataService.getActivities();
      setActivities(data);
    } catch (error) {
      console.error('Error loading activities:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...activities];

    // Search query filter
    if (searchQuery) {
      filtered = filtered.filter(activity =>
        activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.host.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Category filter
    if (filters.category && filters.category.length > 0) {
      filtered = filtered.filter(activity =>
        filters.category!.includes(activity.category)
      );
    }

    // Skill level filter
    if (filters.skillLevel && filters.skillLevel.length > 0) {
      filtered = filtered.filter(activity =>
        activity.skillLevel && filters.skillLevel!.includes(activity.skillLevel)
      );
    }

    // Location filter
    if (filters.location) {
      filtered = filtered.filter(activity =>
        activity.location.name.toLowerCase().includes(filters.location!.toLowerCase()) ||
        activity.location.city.toLowerCase().includes(filters.location!.toLowerCase())
      );
    }

    // Max participants filter
    if (filters.maxParticipants) {
      filtered = filtered.filter(activity =>
        activity.maxParticipants <= filters.maxParticipants!
      );
    }

    setFilteredActivities(filtered);
  };

  const handleActivityAction = (action: ActivityAction, activityId: string) => {
    console.log(`Action: ${action} for activity: ${activityId}`);
    // Handle different actions here
    switch (action) {
      case ActivityAction.LIKE:
        // Handle like
        break;
      case ActivityAction.DISLIKE:
        // Handle dislike
        break;
      case ActivityAction.SHARE:
        // Handle share
        break;
      case ActivityAction.JOIN:
        // Handle join
        break;
      case ActivityAction.LEAVE:
        // Handle leave
        break;
      case ActivityAction.MANAGE:
        // Handle manage
        break;
      case ActivityAction.GROUP_CHAT:
        // Handle group chat
        break;
    }
  };

  const updateFilter = (key: keyof FilterOptions, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({});
    setSearchQuery('');
  };

  const getCategoryLabel = (category: ActivityCategory) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  const getSkillLevelLabel = (skillLevel: SkillLevel) => {
    return skillLevel.charAt(0).toUpperCase() + skillLevel.slice(1).replace('_', ' ');
  };

  if (loading) {
    return (
      <div className="explore-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading activities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="explore-page">
      {/* Header */}
      <div className="explore-header">
        <h1>Explore Activities</h1>
        <p>Discover amazing activities happening around you</p>
      </div>

      {/* Search and Filters */}
      <div className="explore-controls">
        <div className="search-container">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search activities, hosts, or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        
        <button
          className={`filter-toggle ${showFilters ? 'active' : ''}`}
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={20} />
          <span>Filters</span>
        </button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="filter-panel">
          <div className="filter-section">
            <h3>Categories</h3>
            <div className="filter-options">
              {Object.values(ActivityCategory).map(category => (
                <label key={category} className="filter-option">
                  <input
                    type="checkbox"
                    checked={filters.category?.includes(category) || false}
                    onChange={(e) => {
                      const currentCategories = filters.category || [];
                      if (e.target.checked) {
                        updateFilter('category', [...currentCategories, category]);
                      } else {
                        updateFilter('category', currentCategories.filter(c => c !== category));
                      }
                    }}
                  />
                  <span>{getCategoryLabel(category)}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3>Skill Level</h3>
            <div className="filter-options">
              {Object.values(SkillLevel).map(skillLevel => (
                <label key={skillLevel} className="filter-option">
                  <input
                    type="checkbox"
                    checked={filters.skillLevel?.includes(skillLevel) || false}
                    onChange={(e) => {
                      const currentSkillLevels = filters.skillLevel || [];
                      if (e.target.checked) {
                        updateFilter('skillLevel', [...currentSkillLevels, skillLevel]);
                      } else {
                        updateFilter('skillLevel', currentSkillLevels.filter(s => s !== skillLevel));
                      }
                    }}
                  />
                  <span>{getSkillLevelLabel(skillLevel)}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3>Location</h3>
            <div className="location-input">
              <MapPin size={16} />
              <input
                type="text"
                placeholder="Enter city or location..."
                value={filters.location || ''}
                onChange={(e) => updateFilter('location', e.target.value)}
              />
            </div>
          </div>

          <div className="filter-section">
            <h3>Max Participants</h3>
            <div className="participants-input">
              <Users size={16} />
              <input
                type="number"
                placeholder="Max participants"
                value={filters.maxParticipants || ''}
                onChange={(e) => updateFilter('maxParticipants', parseInt(e.target.value) || undefined)}
                min="1"
                max="100"
              />
            </div>
          </div>

          <div className="filter-actions">
            <button className="clear-filters" onClick={clearFilters}>
              Clear All
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="explore-results">
        <div className="results-header">
          <h2>
            {filteredActivities.length} {filteredActivities.length === 1 ? 'Activity' : 'Activities'} Found
          </h2>
          {(searchQuery || Object.keys(filters).length > 0) && (
            <button className="clear-filters-btn" onClick={clearFilters}>
              Clear Filters
            </button>
          )}
        </div>

        {filteredActivities.length === 0 ? (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3>No activities found</h3>
            <p>Try adjusting your search or filters to find more activities.</p>
          </div>
        ) : (
          <div className="activities-grid">
            {filteredActivities.map(activity => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                user={currentUser}
                onAction={handleActivityAction}
                isHosted={activity.hostId === currentUser.id}
                isJoined={activity.participants.some(p => p.id === currentUser.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore; 