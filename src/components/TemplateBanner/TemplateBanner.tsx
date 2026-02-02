import React from 'react';
import { TemplateBannerProps, BannerType, BannerConfig } from '../../types/templates';
import { SUGGESTION_TYPES, LABELS } from '../../constants';
import './TemplateBanner.css';

const TemplateBanner: React.FC<TemplateBannerProps> = ({ 
  type, 
  config, 
  onClick, 
  className = '',
  priority = 1 
}) => {
  const getBannerConfig = (): BannerConfig => {
    // Default configurations for different banner types
    const defaultConfigs: Record<BannerType, BannerConfig> = {
      [SUGGESTION_TYPES.RECOMMENDED]: {
        icon: 'sparkles',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        title: LABELS.HEADERS.RECOMMENDED || 'Recommended for You',
        description: 'Based on your interests and preferences',
        actionText: LABELS.BUTTONS.VIEW_ACTIVITY,
        priority: 1
      },
      [SUGGESTION_TYPES.TRY_SOMETHING_NEW]: {
        icon: 'lightbulb',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        title: 'Try Something New',
        description: 'Expand your horizons with this unique experience',
        actionText: LABELS.BUTTONS.VIEW_ACTIVITY,
        priority: 2
      },
      [SUGGESTION_TYPES.CATEGORY_BASED]: {
        icon: 'trending-up',
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        title: 'Because you like Technology',
        description: 'Similar to your tech interests',
        actionText: LABELS.BUTTONS.VIEW_ACTIVITY,
        priority: 3
      },
      'promotion': {
        icon: 'gift',
        gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        title: 'Special Promotion',
        description: 'Limited time offer for premium activities',
        actionText: 'Learn More',
        priority: 1
      },
      'announcement': {
        icon: 'megaphone',
        gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        title: 'New Feature',
        description: 'Check out our latest updates',
        actionText: 'Explore',
        priority: 2
      },
      'warning': {
        icon: 'alert-triangle',
        gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        title: 'Important Notice',
        description: 'Please review our updated terms',
        actionText: 'Read More',
        priority: 1
      }
    };

    return { ...defaultConfigs[type], ...config };
  };

  const bannerConfig = getBannerConfig();

  const getIcon = (iconName: string) => {
    const iconMap: Record<string, string> = {
      sparkles: '✨',
      lightbulb: '💡',
      'trending-up': '📈',
      gift: '🎁',
      megaphone: '📢',
      'alert-triangle': '⚠️'
    };
    return iconMap[iconName] || '📌';
  };

  const handleClick = () => {
    if (onClick) {
      onClick(config?.activityId || '');
    }
  };

  return (
    <div 
      className={`template-banner ${className}`}
      style={{ 
        background: bannerConfig.gradient,
        borderLeft: `4px solid ${getPriorityColor(priority)}`
      }}
      onClick={handleClick}
      data-priority={priority}
      data-type={type}
    >
      <div className="banner-content">
        <div className="banner-header">
          <span className="banner-icon">{getIcon(bannerConfig.icon)}</span>
          <span className="banner-title">{bannerConfig.title}</span>
        </div>
        <p className="banner-description">{bannerConfig.description}</p>
        {config?.reason && (
          <div className="banner-reason">
            <span className="reason-text">{config.reason}</span>
          </div>
        )}
      </div>
      <div className="banner-action">
        <span className="action-text">{bannerConfig.actionText}</span>
      </div>
    </div>
  );
};

const getPriorityColor = (priority: number): string => {
  const colors = {
    1: '#fbbf24', // Gold
    2: '#60a5fa', // Blue
    3: '#34d399'  // Green
  };
  return colors[priority as keyof typeof colors] || colors[1];
};

export default TemplateBanner; 