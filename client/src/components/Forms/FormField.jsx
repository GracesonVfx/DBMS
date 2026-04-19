// client/src/components/Forms/FormField.jsx
import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const FieldWrapper = styled.div`
  position: relative;
`;

const Label = styled.label`
  display: block;
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme, $focused }) =>
    $focused ? theme.colors.moss : theme.colors.textMuted};
  margin-bottom: 0.5rem;
  transition: color 0.3s ease;
`;

const InputBase = `
  width: 100%;
  padding: 0.85rem 1rem;
  border: 2px solid;
  border-radius: 8px;
  font-family: 'Lora', serif;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  background: #FFFFFF;
  
  &::placeholder {
    color: #BDB4AA;
    font-style: italic;
  }
  
  &:focus {
    outline: none;
  }
`;

const Input = styled.input`
  ${InputBase}
  border-color: ${({ theme, $focused }) =>
    $focused ? theme.colors.moss : theme.colors.sand};
  
  &:focus {
    border-color: ${({ theme }) => theme.colors.moss};
    box-shadow: 0 0 0 4px rgba(45, 80, 22, 0.08);
  }
`;

const TextArea = styled.textarea`
  ${InputBase}
  border-color: ${({ theme, $focused }) =>
    $focused ? theme.colors.moss : theme.colors.sand};
  min-height: 120px;
  resize: vertical;
  
  &:focus {
    border-color: ${({ theme }) => theme.colors.moss};
    box-shadow: 0 0 0 4px rgba(45, 80, 22, 0.08);
  }
`;

const Select = styled.select`
  ${InputBase}
  border-color: ${({ theme, $focused }) =>
    $focused ? theme.colors.moss : theme.colors.sand};
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%238D7B6E' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  padding-right: 2.5rem;
  
  &:focus {
    border-color: ${({ theme }) => theme.colors.moss};
    box-shadow: 0 0 0 4px rgba(45, 80, 22, 0.08);
  }
`;

const FocusLine = styled(motion.div)`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: ${({ theme }) => theme.colors.gold};
  border-radius: 0 0 8px 8px;
`;

function FormField({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required,
  options,
  ...props
}) {
  const [focused, setFocused] = useState(false);

  const commonProps = {
    value,
    onChange: (e) => onChange(e.target.value),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    placeholder,
    required,
    $focused: focused,
    ...props,
  };

  return (
    <FieldWrapper>
      {label && <Label $focused={focused}>{label}</Label>}
      {type === 'textarea' ? (
        <TextArea {...commonProps} />
      ) : type === 'select' ? (
        <Select {...commonProps}>
          <option value="">Select...</option>
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Select>
      ) : (
        <Input type={type} {...commonProps} />
      )}
      {focused && (
        <FocusLine
          layoutId="focus-line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          exit={{ scaleX: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </FieldWrapper>
  );
}

export default FormField;