import { useState } from "react";

/**
 * Generic form validation hook.
 * @param {Object} rules - { fieldName: (value, allValues) => errorString | null }
 * @returns { errors, validate, clearErrors }
 */
export function useFormValidation(rules) {
  const [errors, setErrors] = useState({});

  const validate = (values) => {
    const newErrors = {};
    for (const [field, ruleFn] of Object.entries(rules)) {
      const error = ruleFn(values[field], values);
      if (error) newErrors[field] = error;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // true = valid
  };

  const clearErrors = () => setErrors({});

  return { errors, validate, clearErrors };
}

// ─── Reusable rule creators ───────────────────────────────────────────────────

export const required = (label) => (value) =>
  !String(value ?? "").trim() ? `${label} is required` : null;

export const requiredSelect = (label) => (value) =>
  !value ? `${label} is required` : null;

export const validEmail = () => (value) =>
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value ?? "").trim())
    ? "Please enter a valid email address"
    : null;

export const validIndianPhone = () => (value) =>
  !/^[6-9]\d{9}$/.test(String(value ?? "").trim())
    ? "Please enter a valid phone number"
    : null;

export const requiredWhen = (label, condition) => (value, all) =>
  condition(all) && !String(value ?? "").trim() ? `${label} is required` : null;