import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Tag, FileText, Save, X } from 'lucide-react';
import { Activity, ActivityCategory, SkillLevel, Location, User } from '../../types';
import { MockDataService, mockLocations, mockUsers } from '../../services/mockData';
import './CreateActivity.css';

const CreateActivity: React.FC = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    locationId: '',
    category: ActivityCategory.SOCIAL,
    skillLevel: SkillLevel.ALL_LEVELS,
    maxParticipants: 10,
    tags: [] as string[],
    isPrivate: false
  });
  const [newTag, setNewTag] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentUser] = useState(mockUsers[0]); // Mock current user

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      handleInputChange('tags', [...formData.tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    handleInputChange('tags', formData.tags.filter(tag => tag !== tagToRemove));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Date cannot be in the past';
      }
    }

    if (!formData.time) {
      newErrors.time = 'Time is required';
    }

    if (!formData.locationId) {
      newErrors.locationId = 'Location is required';
    }

    if (formData.maxParticipants < 1) {
      newErrors.maxParticipants = 'Must have at least 1 participant';
    }

    if (formData.maxParticipants > 100) {
      newErrors.maxParticipants = 'Cannot exceed 100 participants';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const selectedLocation = mockLocations.find(loc => loc.id === formData.locationId);
      if (!selectedLocation) {
        throw new Error('Selected location not found');
      }

      const newActivity: Omit<Activity, 'id' | 'createdAt' | 'updatedAt'> = {
        title: formData.title,
        description: formData.description,
        date: new Date(formData.date),
        time: formData.time,
        location: selectedLocation,
        category: formData.category,
        skillLevel: formData.skillLevel,
        maxParticipants: formData.maxParticipants,
        currentParticipants: 1, // Host is automatically a participant
        hostId: currentUser.id,
        host: currentUser,
        participants: [currentUser],
        tags: formData.tags,
        isPrivate: formData.isPrivate,
        status: 'upcoming' as any
      };

      const createdActivity = await MockDataService.createActivity(newActivity);
      console.log('Activity created:', createdActivity);
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        date: '',
        time: '',
        locationId: '',
        category: ActivityCategory.SOCIAL,
        skillLevel: SkillLevel.ALL_LEVELS,
        maxParticipants: 10,
        tags: [],
        isPrivate: false
      });
      
      alert('Activity created successfully!');
    } catch (error) {
      console.error('Error creating activity:', error);
      alert('Failed to create activity. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCategoryLabel = (category: ActivityCategory) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  const getSkillLevelLabel = (skillLevel: SkillLevel) => {
    return skillLevel.charAt(0).toUpperCase() + skillLevel.slice(1).replace('_', ' ');
  };

  return (
    <div className="create-activity-page">
      <div className="create-activity-container">
        <div className="create-activity-header">
          <h1>Create New Activity</h1>
          <p>Share your passion and connect with others through amazing activities</p>
        </div>

        <form onSubmit={handleSubmit} className="create-activity-form">
          {/* Basic Information */}
          <div className="form-section">
            <h2>Basic Information</h2>
            
            <div className="form-group">
              <label htmlFor="title">Activity Title *</label>
              <input
                id="title"
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Enter a catchy title for your activity"
                className={errors.title ? 'error' : ''}
              />
              {errors.title && <span className="error-message">{errors.title}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe what participants can expect from this activity"
                rows={4}
                className={errors.description ? 'error' : ''}
              />
              {errors.description && <span className="error-message">{errors.description}</span>}
            </div>
          </div>

          {/* Date and Time */}
          <div className="form-section">
            <h2>Date & Time</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Date *</label>
                <div className="input-with-icon">
                  <Calendar size={16} />
                  <input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className={errors.date ? 'error' : ''}
                  />
                </div>
                {errors.date && <span className="error-message">{errors.date}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="time">Time *</label>
                <div className="input-with-icon">
                  <Clock size={16} />
                  <input
                    id="time"
                    type="time"
                    value={formData.time}
                    onChange={(e) => handleInputChange('time', e.target.value)}
                    className={errors.time ? 'error' : ''}
                  />
                </div>
                {errors.time && <span className="error-message">{errors.time}</span>}
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="form-section">
            <h2>Location</h2>
            
            <div className="form-group">
              <label htmlFor="location">Location *</label>
              <div className="input-with-icon">
                <MapPin size={16} />
                <select
                  id="location"
                  value={formData.locationId}
                  onChange={(e) => handleInputChange('locationId', e.target.value)}
                  className={errors.locationId ? 'error' : ''}
                >
                  <option value="">Select a location</option>
                  {mockLocations.map(location => (
                    <option key={location.id} value={location.id}>
                      {location.name}, {location.city}
                    </option>
                  ))}
                </select>
              </div>
              {errors.locationId && <span className="error-message">{errors.locationId}</span>}
            </div>
          </div>

          {/* Category and Settings */}
          <div className="form-section">
            <h2>Category & Settings</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value as ActivityCategory)}
                >
                  {Object.values(ActivityCategory).map(category => (
                    <option key={category} value={category}>
                      {getCategoryLabel(category)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="skillLevel">Skill Level</label>
                <select
                  id="skillLevel"
                  value={formData.skillLevel}
                  onChange={(e) => handleInputChange('skillLevel', e.target.value as SkillLevel)}
                >
                  {Object.values(SkillLevel).map(skillLevel => (
                    <option key={skillLevel} value={skillLevel}>
                      {getSkillLevelLabel(skillLevel)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="maxParticipants">Max Participants</label>
                <div className="input-with-icon">
                  <Users size={16} />
                  <input
                    id="maxParticipants"
                    type="number"
                    value={formData.maxParticipants}
                    onChange={(e) => handleInputChange('maxParticipants', parseInt(e.target.value) || 1)}
                    min="1"
                    max="100"
                    className={errors.maxParticipants ? 'error' : ''}
                  />
                </div>
                {errors.maxParticipants && <span className="error-message">{errors.maxParticipants}</span>}
              </div>

              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.isPrivate}
                    onChange={(e) => handleInputChange('isPrivate', e.target.checked)}
                  />
                  <span>Private Activity</span>
                </label>
                <small>Private activities are only visible to invited participants</small>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="form-section">
            <h2>Tags</h2>
            <p>Add relevant tags to help others discover your activity</p>
            
            <div className="form-group">
              <div className="tag-input">
                <Tag size={16} />
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Add a tag and press Enter"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="add-tag-btn"
                >
                  Add
                </button>
              </div>
            </div>

            {formData.tags.length > 0 && (
              <div className="tags-container">
                {formData.tags.map((tag, index) => (
                  <span key={index} className="tag">
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="remove-tag-btn"
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => window.history.back()}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="spinner"></div>
                  Creating...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Create Activity
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateActivity; 