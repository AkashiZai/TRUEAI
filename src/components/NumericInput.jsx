import { useState } from 'react';
import { clampFinite } from '../engine/securityUtils';

/**
 * Ergonomic bounded numeric input that lets users clear and type multi-digit
 * numbers freely while focused, committing valid in-range numbers live and
 * strictly clamping to [min, max] on blur or Enter.
 */
export default function NumericInput({
  value,
  min,
  max,
  fallback,
  integer = false,
  onCommit,
  onFocus,
  onBlur,
  onKeyDown,
  ...rest
}) {
  const [draft, setDraft] = useState(String(value));
  const [isFocused, setIsFocused] = useState(false);

  const commit = (rawStr) => {
    const clamped = clampFinite(rawStr, min, max, fallback);
    const finalVal = integer ? Math.round(clamped) : clamped;
    setDraft(String(finalVal));
    if (finalVal !== value) {
      onCommit(finalVal);
    }
  };

  return (
    <input
      {...rest}
      type="number"
      min={min}
      max={max}
      value={isFocused ? draft : String(value)}
      onFocus={(e) => {
        setDraft(String(value));
        setIsFocused(true);
        onFocus?.(e);
      }}
      onChange={(e) => {
        const nextStr = e.target.value;
        setDraft(nextStr);
        if (nextStr.trim() === '') return;
        const parsed = Number(nextStr);
        if (Number.isFinite(parsed) && parsed >= min && parsed <= max) {
          const finalVal = integer ? Math.round(parsed) : parsed;
          if (finalVal !== value) {
            onCommit(finalVal);
          }
        }
      }}
      onBlur={(e) => {
        commit(e.target.value);
        setIsFocused(false);
        onBlur?.(e);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          commit(e.currentTarget.value);
        }
        onKeyDown?.(e);
      }}
    />
  );
}
