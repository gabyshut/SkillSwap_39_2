import {
  memo,
  type FC,
  type ReactElement,
  type ReactNode,
  useState,
} from 'react'

import style from './form-input.module.css'
import EyeIcon from '../../../../public/assets/icons/eye.svg?react'
import EyeSlashIcon from '../../../../public/assets/icons/eye-slash.svg?react'

interface FormInputProps {
  label?: string
  placeholder?: string
  name?: string
  value?: string | number
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void
  helperText?: string
  error?: boolean
  type?: 'text' | 'number' | 'password' | 'email' | 'textarea'
  children?: ReactElement | ReactNode[]
  defaultValue?: string | number
  icon?: ReactNode
}

export const FormInput: FC<FormInputProps> = memo(
  ({
    label = '',
    placeholder = '',
    name = '',
    value,
    onChange,
    helperText = '',
    error = false,
    type = 'text',
    children,
    defaultValue,
    icon,
  }) => {
    const [innerValue, setInnerValue] = useState(defaultValue?.toString() || '')
    const inputValue = value !== undefined ? String(value) : innerValue
    const [showPassword, setShowPassword] = useState(false)
    const inputId = name.trim()
    const isPasswordType = type === 'password'
    const isTextareaType = type === 'textarea'
    const inputType = isPasswordType && showPassword ? 'text' : type

    const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      if (onChange) {
        onChange(e)
      } else {
        setInnerValue(e.target.value)
      }
    }

    return (
      <div className={style.wrapper}>
        <div className={style.inputContainer}>
          {label && (
            <label
              htmlFor={inputId}
              className={style.label}
            >
              {label}
            </label>
          )}
          {isTextareaType ? (
            <textarea
              id={inputId}
              className={`${style.input} ${style.textarea} ${error ? style.error : ''}`}
              placeholder={placeholder}
              value={inputValue}
              onChange={handleChange}
              name={name}
              aria-describedby={
                helperText && error ? `${name}--error` : undefined
              }
              aria-invalid={error}
            />
          ) : (
            <input
              id={inputId}
              className={`${style.input} ${error ? style.error : ''}`}
              // тип назначаем только для input
              type={inputType as string}
              placeholder={placeholder}
              value={inputValue}
              onChange={handleChange}
              name={name}
              aria-describedby={
                helperText && error ? `${name}--error` : undefined
              }
              aria-invalid={error}
            />
          )}
          {isPasswordType ? (
            <button
              type='button'
              className={style.toggleIcon}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeSlashIcon className={style.icon} />
              ) : (
                <EyeIcon className={style.icon} />
              )}
            </button>
          ) : (
            icon && <div className={style.toggleIcon}> {icon}</div>
          )}
        </div>
        {helperText && (
          <span
            className={`${style.helperText} ${error ? style.errorText : ''}`}
            id={helperText && error ? `${name}--error` : undefined}
          >
            {helperText}
          </span>
        )}
        {children && <div className={style.children}>{children}</div>}
      </div>
    )
  }
)
