import React, { useState, useEffect } from 'react';
import { User, Activity, ActivityCategory, ActivityAction } from '../../types';
import { MockDataService, mockUsers, mockActivities } from '../../services/mockData';
import ActivityCard from '../../components/ActivityCard/ActivityCard';
import { Edit, Star, StarOff, Settings, Calendar, Users, MapPin } from 'lucide-react';
import './Profile.css';

const Profile: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [hostedActivities, setHostedActivities] = useState<Activity[]>([]);
  const [joinedActivities, setJoinedActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'hosted' | 'joined'>('hosted');
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    bio: '',
    categoriesOfInterest: [] as ActivityCategory[]
  });

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      setLoading(true);
      // Mock current user
      const currentUser = mockUsers[0];
      setUser(currentUser);
      
      // Load user's activities
      const allActivities = await MockDataService.getActivities();
      const hosted = allActivities.filter(activity => activity.hostId === currentUser.id);
      const joined = allActivities.filter(activity => 
        activity.participants.some(p => p.id === currentUser.id) && 
        activity.hostId !== currentUser.id
      );
      
      setHostedActivities(hosted);
      setJoinedActivities(joined);
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleActivityAction = (action: ActivityAction, activityId: string) => {
    console.log(`Action: ${action} for activity: ${activityId}`);
    // Handle different actions here
  };

  const handleFeatureActivity = async (activityId: string) => {
    if (!user) return;
    
    try {
      // In a real app, this would update the user's featured activity
      setUser(prev => prev ? { ...prev, featuredActivityId: activityId } : null);
      console.log(`Featured activity: ${activityId}`);
    } catch (error) {
      console.error('Error featuring activity:', error);
    }
  };

  const handleUnfeatureActivity = async () => {
    if (!user) return;
    
    try {
      setUser(prev => prev ? { ...prev, featuredActivityId: undefined } : null);
      console.log('Unfeatured activity');
    } catch (error) {
      console.error('Error unfeaturing activity:', error);
    }
  };

  const handleEditProfile = () => {
    if (user) {
      setEditForm({
        bio: user.bio,
        categoriesOfInterest: user.categoriesOfInterest
      });
      setIsEditing(true);
    }
  };

  const handleSaveProfile = async () => {
    if (!user) return;
    
    try {
      // In a real app, this would save to the backend
      setUser(prev => prev ? {
        ...prev,
        bio: editForm.bio,
        categoriesOfInterest: editForm.categoriesOfInterest
      } : null);
      setIsEditing(false);
      console.log('Profile updated');
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const toggleCategory = (category: ActivityCategory) => {
    setEditForm(prev => ({
      ...prev,
      categoriesOfInterest: prev.categoriesOfInterest.includes(category)
        ? prev.categoriesOfInterest.filter(c => c !== category)
        : [...prev.categoriesOfInterest, category]
    }));
  };

  const getCategoryLabel = (category: ActivityCategory) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  const getFeaturedActivity = () => {
    if (!user?.featuredActivityId) return null;
    return [...hostedActivities, ...joinedActivities].find(
      activity => activity.id === user.featuredActivityId
    );
  };

  if (loading) {
    return (
      <div className="profile-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-page">
        <div className="error-container">
          <h2>User not found</h2>
          <p>Unable to load user profile.</p>
        </div>
      </div>
    );
  }

  const featuredActivity = getFeaturedActivity();

  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar-section">
            <img 
              src={user.profilePicture} 
              alt={user.username}
              className="profile-avatar"
            />
            <div className="profile-info">
              <h1>{user.username}</h1>
              <p className="profile-email">{user.email}</p>
              {!isEditing ? (
                <div className="profile-bio">
                  <p>{user.bio}</p>
                  <button 
                    className="edit-profile-btn"
                    onClick={handleEditProfile}
                  >
                    <Edit size={16} />
                    Edit Profile
                  </button>
                </div>
              ) : (
                <div className="edit-profile-form">
                  <textarea
                    value={editForm.bio}
                    onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                    placeholder="Tell us about yourself..."
                    rows={3}
                    className="bio-input"
                  />
                  <div className="edit-actions">
                    <button 
                      className="save-btn"
                      onClick={handleSaveProfile}
                    >
                      Save
                    </button>
                    <button 
                      className="cancel-btn"
                      onClick={handleCancelEdit}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Categories of Interest */}
          <div className="categories-section">
            <h3>Categories of Interest</h3>
            {!isEditing ? (
              <div className="categories-display">
                {user.categoriesOfInterest.map(category => (
                  <span key={category} className="category-tag">
                    {getCategoryLabel(category)}
                  </span>
                ))}
              </div>
            ) : (
              <div className="categories-edit">
                {Object.values(ActivityCategory).map(category => (
                  <label key={category} className="category-checkbox">
                    <input
                      type="checkbox"
                      checked={editForm.categoriesOfInterest.includes(category)}
                      onChange={() => toggleCategory(category)}
                    />
                    <span>{getCategoryLabel(category)}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Featured Activity */}
        {featuredActivity && (
          <div className="featured-activity-section">
            <div className="featured-header">
              <h2>Featured Activity</h2>
              <button 
                className="unfeature-btn"
                onClick={handleUnfeatureActivity}
              >
                <StarOff size={16} />
                Unfeature
              </button>
            </div>
            <ActivityCard
              activity={featuredActivity}
              user={user}
              onAction={handleActivityAction}
              isHosted={featuredActivity.hostId === user.id}
              isJoined={featuredActivity.participants.some(p => p.id === user.id)}
            />
          </div>
        )}

        {/* Activities Tabs */}
        <div className="activities-section">
          <div className="activities-header">
            <h2>My Activities</h2>
            <div className="tab-navigation">
              <button
                className={`tab-btn ${activeTab === 'hosted' ? 'active' : ''}`}
                onClick={() => setActiveTab('hosted')}
              >
                Hosted ({hostedActivities.length})
              </button>
              <button
                className={`tab-btn ${activeTab === 'joined' ? 'active' : ''}`}
                onClick={() => setActiveTab('joined')}
              >
                Joined ({joinedActivities.length})
              </button>
            </div>
          </div>

          <div className="activities-content">
            {activeTab === 'hosted' ? (
              <div className="activities-grid">
                {hostedActivities.length === 0 ? (
                  <div className="no-activities">
                    <Calendar size={48} />
                    <h3>No hosted activities yet</h3>
                    <p>Start creating activities to see them here!</p>
                  </div>
                ) : (
                  hostedActivities.map(activity => (
                    <div key={activity.id} className="activity-card-wrapper">
                      <ActivityCard
                        activity={activity}
                        user={user}
                        onAction={handleActivityAction}
                        isHosted={true}
                      />
                      {!user.featuredActivityId && (
                        <button
                          className="feature-btn"
                          onClick={() => handleFeatureActivity(activity.id)}
                        >
                          <Star size={16} />
                          Feature
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="activities-grid">
                {joinedActivities.length === 0 ? (
                  <div className="no-activities">
                    <Users size={48} />
                    <h3>No joined activities yet</h3>
                    <p>Join some activities to see them here!</p>
                  </div>
                ) : (
                  joinedActivities.map(activity => (
                    <div key={activity.id} className="activity-card-wrapper">
                      <ActivityCard
                        activity={activity}
                        user={user}
                        onAction={handleActivityAction}
                        isJoined={true}
                      />
                      {!user.featuredActivityId && (
                        <button
                          className="feature-btn"
                          onClick={() => handleFeatureActivity(activity.id)}
                        >
                          <Star size={16} />
                          Feature
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile; 