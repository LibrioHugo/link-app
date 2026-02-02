import React from 'react';
import { format } from 'date-fns';
import { Heart, Share2, MessageCircle, Settings, Users, MapPin, Calendar, Clock } from 'lucide-react';
import { ActivityCardProps, ActivityAction, ActivityCategory, SkillLevel } from '../../types';
import './ActivityCard.css';

const ActivityCard: React.FC<ActivityCardProps> = ({ 
  activity, 
  user, 
  onAction, 
  isHosted = false, 
  isJoined = false 
}) => {
  const isOpenActivity = !isHosted && !isJoined;
  const isFull = activity.currentParticipants >= activity.maxParticipants;

  const getCategoryColor = (category: ActivityCategory) => {
    const colors: Record<ActivityCategory, string> = {
      [ActivityCategory.SPORTS]: '#3B82F6',
      [ActivityCategory.OUTDOOR]: '#10B981',
      [ActivityCategory.CULTURE]: '#8B5CF6',
      [ActivityCategory.FOOD]: '#F59E0B',
      [ActivityCategory.TECHNOLOGY]: '#EF4444',
      [ActivityCategory.MUSIC]: '#EC4899',
      [ActivityCategory.ART]: '#8B5CF6',
      [ActivityCategory.EDUCATION]: '#06B6D4',
      [ActivityCategory.SOCIAL]: '#F97316',
      [ActivityCategory.FITNESS]: '#10B981',
      [ActivityCategory.GAMING]: '#6366F1',
      [ActivityCategory.TRAVEL]: '#84CC16',
      [ActivityCategory.BUSINESS]: '#6B7280',
      [ActivityCategory.VOLUNTEERING]: '#059669',
      [ActivityCategory.OTHER]: '#6B7280'
    };
    return colors[category] || '#6B7280';
  };

  const getSkillLevelColor = (skillLevel: SkillLevel) => {
    const colors: Record<SkillLevel, string> = {
      [SkillLevel.BEGINNER]: '#10B981',
      [SkillLevel.INTERMEDIATE]: '#F59E0B',
      [SkillLevel.ADVANCED]: '#EF4444',
      [SkillLevel.ALL_LEVELS]: '#6B7280'
    };
    return colors[skillLevel] || '#6B7280';
  };

  const handleAction = (action: ActivityAction) => {
    onAction(action, activity.id);
  };

  return (
    <div className="activity-card">
      {/* Header */}
      <div className="activity-card-header">
        <div className="activity-card-host">
          <img 
            src={activity.host.profilePicture} 
            alt={activity.host.username}
            className="host-avatar"
          />
          <div className="host-info">
            <span className="host-name">{activity.host.username}</span>
            <span className="host-title">Host</span>
          </div>
        </div>
        <div className="activity-card-status">
          {isFull && <span className="status-full">Full</span>}
          {activity.isPrivate && <span className="status-private">Private</span>}
        </div>
      </div>

      {/* Content */}
      <div className="activity-card-content">
        <h3 className="activity-title">{activity.title}</h3>
        <p className="activity-description">{activity.description}</p>
        
        <div className="activity-meta">
          <div className="meta-item">
            <Calendar className="meta-icon" size={16} />
            <span>{format(activity.date, 'MMM dd, yyyy')}</span>
          </div>
          <div className="meta-item">
            <Clock className="meta-icon" size={16} />
            <span>{activity.time}</span>
          </div>
          <div className="meta-item">
            <MapPin className="meta-icon" size={16} />
            <span>{activity.location.name}</span>
          </div>
          <div className="meta-item">
            <Users className="meta-icon" size={16} />
            <span>{activity.currentParticipants}/{activity.maxParticipants}</span>
          </div>
        </div>

        <div className="activity-tags">
          <span 
            className="category-tag"
            style={{ backgroundColor: getCategoryColor(activity.category) }}
          >
            {activity.category}
          </span>
          {activity.skillLevel && (
            <span 
              className="skill-level-tag"
              style={{ backgroundColor: getSkillLevelColor(activity.skillLevel) }}
            >
              {activity.skillLevel}
            </span>
          )}
          {activity.tags.slice(0, 2).map((tag, index) => (
            <span key={index} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="activity-card-footer">
        {isOpenActivity && (
          <>
            <button 
              className="action-btn like-btn"
              onClick={() => handleAction(ActivityAction.LIKE)}
            >
              <Heart size={18} />
              <span>Like</span>
            </button>
            <button 
              className="action-btn dislike-btn"
              onClick={() => handleAction(ActivityAction.DISLIKE)}
            >
              <span>Dislike</span>
            </button>
            <button 
              className="action-btn share-btn"
              onClick={() => handleAction(ActivityAction.SHARE)}
            >
              <Share2 size={18} />
              <span>Share</span>
            </button>
          </>
        )}

        {isHosted && (
          <>
            <button 
              className="action-btn manage-btn"
              onClick={() => handleAction(ActivityAction.MANAGE)}
            >
              <Settings size={18} />
              <span>Manage</span>
            </button>
            <button 
              className="action-btn chat-btn"
              onClick={() => handleAction(ActivityAction.GROUP_CHAT)}
            >
              <MessageCircle size={18} />
              <span>Group Chat</span>
            </button>
            <button 
              className="action-btn share-btn"
              onClick={() => handleAction(ActivityAction.SHARE)}
            >
              <Share2 size={18} />
              <span>Share</span>
            </button>
          </>
        )}

        {isJoined && (
          <>
            <button 
              className="action-btn chat-btn"
              onClick={() => handleAction(ActivityAction.GROUP_CHAT)}
            >
              <MessageCircle size={18} />
              <span>Group Chat</span>
            </button>
            <button 
              className="action-btn leave-btn"
              onClick={() => handleAction(ActivityAction.LEAVE)}
            >
              <span>Leave</span>
            </button>
            <button 
              className="action-btn share-btn"
              onClick={() => handleAction(ActivityAction.SHARE)}
            >
              <Share2 size={18} />
              <span>Share</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ActivityCard; 