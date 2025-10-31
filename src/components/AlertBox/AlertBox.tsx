

// components/AlertBox/AlertBox.tsx
import React,  {Children } from 'react';
// import type {AlertType } from '../../types/index';

export type AlertType = 'success' | 'error' | 'warning' | 'info';

export interface AlertBoxProps {
  type: AlertType;
  message: string;
  onClose?: () => void;
  children?: React.ReactNode;
}

export default function AlertBox(alert:AlertBoxProps){

   const alertStyles = {
    success: 'bg-green-100 border-green-500 text-green-700',
    error: 'bg-red-100 border-red-500 text-red-700',
    warning: 'bg-yellow-100 border-yellow-500 text-yellow-700',
    info: 'bg-blue-100 border-blue-500 text-blue-700'
  };
  return(
    <div className={`text-l p-4 border-l-4 ${alertStyles[alert.type]}`}>
      <div className="flex justify-between items-center">
        <p>{alert.message}</p>
        {alert.onClose && (
          <button
            onClick={alert.onClose}  className="ml-4 text-gray-500 hover:text-gray-700">
            *
          </button>
        )}
      </div>
        {alert.children}
    </div>
  )
}