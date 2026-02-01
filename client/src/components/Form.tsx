import React from 'react';
import { cn } from '@/lib/utils';

interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  children?: React.ReactNode;
}

const Form = React.forwardRef<HTMLFormElement, FormProps>(
  ({ className, children, ...props }, ref) => (
    <form ref={ref} className={cn('w-full', className)} {...props}>
      {children}
    </form>
  )
);

Form.displayName = 'Form';

interface FormGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

const FormGroup = React.forwardRef<HTMLDivElement, FormGroupProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('mb-6', className)} {...props}>
      {children}
    </div>
  )
);

FormGroup.displayName = 'FormGroup';

interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children?: React.ReactNode;
  required?: boolean;
}

const FormLabel = React.forwardRef<HTMLLabelElement, FormLabelProps>(
  ({ className, children, required, ...props }, ref) => (
    <label
      ref={ref}
      className={cn('block text-sm font-semibold text-foreground mb-2', className)}
      {...props}
    >
      {children}
      {required && <span className="text-destructive ml-1">*</span>}
    </label>
  )
);

FormLabel.displayName = 'FormLabel';

interface FormHelperTextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children?: React.ReactNode;
  error?: boolean;
}

const FormHelperText = React.forwardRef<HTMLParagraphElement, FormHelperTextProps>(
  ({ className, children, error = false, ...props }, ref) => (
    <p
      ref={ref}
      className={cn(
        'text-xs mt-1',
        error ? 'text-destructive' : 'text-muted-foreground',
        className
      )}
      {...props}
    >
      {children}
    </p>
  )
);

FormHelperText.displayName = 'FormHelperText';

export { Form, FormGroup, FormLabel, FormHelperText };
export type { FormProps, FormGroupProps, FormLabelProps, FormHelperTextProps };
