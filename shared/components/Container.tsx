
import React from 'react';
import { containerStyles } from './container.css';
interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const Container: React.FC<ContainerProps> = ({ children, className }) => {
  return (
    <div className={`${containerStyles.base} ${className || ''}`}>
      {children}
    </div>
  );
};
