// Form types for reusable form components

export type FieldType = 
  | 'text' 
  | 'textarea' 
  | 'select' 
  | 'checkbox' 
  | 'number' 
  | 'date' 
  | 'time' 
  | 'email' 
  | 'password';

export interface FormOption {
  value: string | number;
  label: string;
}

export interface ValidationRule {
  required?: boolean;
  min?: number;
  max?: number;
  pattern?: RegExp;
  custom?: (value: any) => string | null;
}

export interface FormFieldProps {
  type?: FieldType;
  name: string;
  label?: string;
  placeholder?: string;
  value?: any;
  onChange: (name: string, value: any) => void;
  error?: string | null;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  options?: FormOption[];
  icon?: React.ReactNode | string;
  min?: number;
  max?: number;
  rows?: number;
  validation?: ValidationRule;
  [key: string]: any; // Allow additional props
}

export interface FormConfig {
  fields: FormFieldConfig[];
  validation?: Record<string, ValidationRule>;
  submitText?: string;
  cancelText?: string;
  onSubmit?: (data: Record<string, any>) => void;
  onCancel?: () => void;
}

export interface FormFieldConfig {
  name: string;
  type: FieldType;
  label?: string;
  placeholder?: string;
  required?: boolean;
  options?: FormOption[];
  icon?: string;
  validation?: ValidationRule;
  [key: string]: any;
}

export interface FormState {
  values: Record<string, any>;
  errors: Record<string, string | null>;
  touched: Record<string, boolean>;
  isValid: boolean;
  isSubmitting: boolean;
} 