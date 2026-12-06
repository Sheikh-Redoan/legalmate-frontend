import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Input, InputProps } from '../../../components/ui/Input';

export interface PasswordFieldWithToggleProps extends Omit<InputProps, 'type' | 'rightIcon'> {
  label?: string;
}

export const PasswordFieldWithToggle = React.forwardRef<HTMLInputElement, PasswordFieldWithToggleProps>(
  ({ label = 'Password', ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
      <Input
        ref={ref}
        type={showPassword ? 'text' : 'password'}
        label={label}
        rightIcon={
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-slate-400 hover:text-slate-600 focus:outline-none"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        }
        {...props}
      />
    );
  }
);

PasswordFieldWithToggle.displayName = 'PasswordFieldWithToggle';
