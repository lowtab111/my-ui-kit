// src/ui/Button.tsx
import React from 'react';
import './Button.css';

// Описываем, какие настройки (пропсы) может принимать наша кнопка
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary', // значение по умолчанию
  size = 'md',         // значение по умолчанию
  children,            // текст внутри кнопки
  className = '',
  ...props             // все остальные стандартные свойства (onClick, disabled и т.д.)
}) => {
  // Собираем итоговый CSS-класс из переданных настроек
  const classes = `ui-btn ui-btn--${variant} ui-btn--${size} ${className}`.trim();

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};
