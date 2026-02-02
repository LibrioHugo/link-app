import React from 'react';
import { FormFieldProps, FieldType, FormOption } from '../../types/forms';
import { LABELS, VALIDATION_MESSAGES } from '../../constants';
import './FormField.css';

const FormField: React.FC<FormFieldProps> = ({
  type = 'text',
  name,
  label,
  placeholder,
  value,
  onChange,
  error,
  required = false,
  disabled = false,
  className = '',
  options = [],
  icon,
  min,
  max,
  rows = 4,
  validation,
  ...props
}) => {
  const getFieldId = () => `field-${name}`;
  const getLabelText = () => label || LABELS.FORMS[name as keyof typeof LABELS.FORMS] || name;
  const getPlaceholderText = () => placeholder || LABELS.PLACEHOLDERS[name as keyof typeof LABELS.PLACEHOLDERS] || '';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    let newValue: any = e.target.value;
    
    // Handle number inputs
    if (type === 'number') {
      newValue = newValue === '' ? '' : Number(newValue);
    }
    
    // Handle checkbox inputs
    if (type === 'checkbox') {
      newValue = (e.target as HTMLInputElement).checked;
    }

    onChange(name, newValue);
  };

  const renderInput = () => {
    const commonProps = {
      id: getFieldId(),
      name,
      value: value || '',
      onChange: handleChange,
      disabled,
      className: `form-field-input ${error ? 'error' : ''} ${className}`,
      placeholder: getPlaceholderText(),
      ...props
    };

    switch (type) {
      case 'textarea':
        return (
          <textarea
            {...commonProps}
            rows={rows}
            className={`form-field-input textarea ${error ? 'error' : ''} ${className}`}
          />
        );

      case 'select':
        return (
          <select {...commonProps} className={`form-field-input select ${error ? 'error' : ''} ${className}`}>
            <option value="">Select an option</option>
            {options.map((option: FormOption) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'checkbox':
        return (
          <div className="checkbox-container">
            <input
              {...commonProps}
              type="checkbox"
              checked={Boolean(value)}
              className={`form-field-checkbox ${error ? 'error' : ''} ${className}`}
            />
            <span className="checkbox-custom"></span>
          </div>
        );

      case 'number':
        return (
          <input
            {...commonProps}
            type="number"
            min={min}
            max={max}
            className={`form-field-input number ${error ? 'error' : ''} ${className}`}
          />
        );

      case 'date':
        return (
          <input
            {...commonProps}
            type="date"
            className={`form-field-input date ${error ? 'error' : ''} ${className}`}
          />
        );

      case 'time':
        return (
          <input
            {...commonProps}
            type="time"
            className={`form-field-input time ${error ? 'error' : ''} ${className}`}
          />
        );

      default:
        return (
          <input
            {...commonProps}
            type="text"
            className={`form-field-input text ${error ? 'error' : ''} ${className}`}
          />
        );
    }
  };

  const renderIcon = () => {
    if (!icon) return null;
    
    return (
      <div className="field-icon">
        {typeof icon === 'string' ? <span>{icon}</span> : icon}
      </div>
    );
  };

  const getErrorMessage = () => {
    if (!error) return null;
    
    // Check if error is a validation message key
    if (typeof error === 'string' && error in VALIDATION_MESSAGES) {
      return VALIDATION_MESSAGES[error as keyof typeof VALIDATION_MESSAGES];
    }
    
    return error;
  };

  return (
    <div className={`form-field ${type} ${error ? 'has-error' : ''} ${disabled ? 'disabled' : ''}`}>
      {type !== 'checkbox' && (
        <label htmlFor={getFieldId()} className="form-field-label">
          {getLabelText()}
          {required && <span className="required">*</span>}
        </label>
      )}
      
      <div className="form-field-container">
        {renderIcon()}
        {renderInput()}
      </div>
      
      {error && (
        <span className="form-field-error">
          {getErrorMessage()}
        </span>
      )}
      
      {type === 'checkbox' && (
        <label htmlFor={getFieldId()} className="checkbox-label">
          {getLabelText()}
          {required && <span className="required">*</span>}
        </label>
      )}
    </div>
  );
};

export default FormField; 