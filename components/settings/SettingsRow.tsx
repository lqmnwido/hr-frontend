"use client";

import { FC, useState } from 'react';
import clsx from 'clsx';

interface SettingsRowProps {
  title: string;
  description: string;
  initialChecked?: boolean;
}

const SettingsRow: FC<SettingsRowProps> = ({ title, description, initialChecked = false }) => {
  const [isChecked, setIsChecked] = useState(initialChecked);

  return (
    <div className="flex items-center justify-between py-4 border-b last:border-0">
      <div>
        <h4 className="text-lg font-medium text-gray-900">{title}</h4>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <button
        onClick={() => setIsChecked(!isChecked)}
        className={clsx(
          'w-14 h-8 rounded-full flex items-center transition-colors',
          isChecked ? 'bg-indigo-600' : 'bg-gray-300'
        )}
      >
        <span
          className={clsx(
            'w-6 h-6 rounded-full bg-white shadow-md transform transition-transform',
            isChecked ? 'translate-x-7' : 'translate-x-1'
          )}
        />
      </button>
    </div>
  );
};

export default SettingsRow;
