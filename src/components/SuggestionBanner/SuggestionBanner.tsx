import React from 'react';
import { Sparkles, TrendingUp, Lightbulb } from 'lucide-react';
import { SuggestionBanner as SuggestionBannerType } from '../../types';
import './SuggestionBanner.css';

interface SuggestionBannerProps {
  banner: SuggestionBannerType;
  onClick: (activityId: string) => void;
}

const SuggestionBanner: React.FC<SuggestionBannerProps> = ({ banner, onClick }) => {
  const getBannerIcon = () => {
    switch (banner.type) {
      case 'recommended':
        return <Sparkles className="banner-icon" size={20} />;
      case 'try_something_new':
        return <Lightbulb className="banner-icon" size={20} />;
      case 'category_based':
        return <TrendingUp className="banner-icon" size={20} />;
      default:
        return <Sparkles className="banner-icon" size={20} />;
    }
  };

  const getBannerStyle = () => {
    switch (banner.type) {
      case 'recommended':
        return {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white'
        };
      case 'try_something_new':
        return {
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          color: 'white'
        };
      case 'category_based':
        return {
          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          color: 'white'
        };
      default:
        return {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white'
        };
    }
  };

  const handleClick = () => {
    onClick(banner.activityId);
  };

  return (
    <div 
      className="suggestion-banner"
      style={getBannerStyle()}
      onClick={handleClick}
    >
      <div className="banner-content">
        <div className="banner-header">
          {getBannerIcon()}
          <span className="banner-title">{banner.title}</span>
        </div>
        <p className="banner-description">{banner.description}</p>
        <div className="banner-reason">
          <span className="reason-text">{banner.reason}</span>
        </div>
      </div>
      <div className="banner-action">
        <span className="action-text">View Activity</span>
      </div>
    </div>
  );
};

export default SuggestionBanner; 