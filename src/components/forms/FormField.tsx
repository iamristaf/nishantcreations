import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, required, hint, className, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        <label className="form-field-label">
          {label}
          {required && <span className="text-accent ml-1">*</span>}
        </label>
        {hint && (
          <p className="text-xs text-ink-light font-sans mb-1">{hint}</p>
        )}
        <input
          ref={ref}
          className={cn(
            "form-input",
            error && "form-input-error",
            className
          )}
          {...props}
        />
        {error && <p className="form-error">{error}</p>}
      </div>
    );
  }
);
FormField.displayName = "FormField";

interface TextAreaFieldProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
}

export const TextAreaField = forwardRef<
  HTMLTextAreaElement,
  TextAreaFieldProps
>(({ label, error, required, hint, className, ...props }, ref) => {
  return (
    <div className="space-y-1.5">
      <label className="form-field-label">
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </label>
      {hint && (
        <p className="text-xs text-ink-light font-sans mb-1">{hint}</p>
      )}
      <textarea
        ref={ref}
        className={cn(
          "form-textarea",
          error && "form-input-error",
          className
        )}
        {...props}
      />
      {error && <p className="form-error">{error}</p>}
    </div>
  );
});
TextAreaField.displayName = "TextAreaField";

interface SelectFieldProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  required?: boolean;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({ label, error, required, options, placeholder, className, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        <label className="form-field-label">
          {label}
          {required && <span className="text-accent ml-1">*</span>}
        </label>
        <select
          ref={ref}
          className={cn(
            "form-select",
            error && "form-input-error",
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="form-error">{error}</p>}
      </div>
    );
  }
);
SelectField.displayName = "SelectField";

interface RadioGroupProps {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  required?: boolean;
}

export function RadioGroup({
  label,
  name,
  options,
  value,
  onChange,
  error,
  required,
}: RadioGroupProps) {
  return (
    <div className="space-y-2">
      <label className="form-field-label">
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </label>
      <div className="flex flex-wrap gap-4">
        {options.map((opt) => (
          <label key={opt.value} className="custom-radio">
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange?.(opt.value)}
              className="w-4 h-4 border-2 border-rule"
              style={{ accentColor: "#111111" }}
            />
            <span className="text-sm text-ink font-sans">{opt.label}</span>
          </label>
        ))}
      </div>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}

interface CheckboxGroupProps {
  label: string;
  options: { value: string; label: string }[];
  value?: string[];
  onChange?: (value: string[]) => void;
  error?: string;
  required?: boolean;
}

export function CheckboxGroup({
  label,
  options,
  value = [],
  onChange,
  error,
  required,
}: CheckboxGroupProps) {
  const toggle = (v: string) => {
    const next = value.includes(v)
      ? value.filter((x) => x !== v)
      : [...value, v];
    onChange?.(next);
  };

  return (
    <div className="space-y-2">
      <label className="form-field-label">
        {label}
        {required && <span className="text-accent ml-1">*</span>}
      </label>
      <div className="flex flex-wrap gap-4">
        {options.map((opt) => (
          <label key={opt.value} className="custom-checkbox">
            <input
              type="checkbox"
              checked={value.includes(opt.value)}
              onChange={() => toggle(opt.value)}
              style={{ accentColor: "#111111" }}
            />
            <span className="text-sm text-ink font-sans">{opt.label}</span>
          </label>
        ))}
      </div>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}

interface SingleCheckboxProps {
  label: string;
  description?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  error?: string;
}

export function SingleCheckbox({
  label,
  description,
  checked,
  onChange,
  error,
}: SingleCheckboxProps) {
  return (
    <div className="space-y-1.5">
      <label className="custom-checkbox cursor-pointer">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange?.(e.target.checked)}
          style={{ accentColor: "#111111" }}
        />
        <div>
          <span className="text-sm font-medium text-ink font-sans">{label}</span>
          {description && (
            <p className="text-xs text-ink-light font-sans mt-0.5">{description}</p>
          )}
        </div>
      </label>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}
