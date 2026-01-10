import { LucideIcon } from 'lucide-react';
import { FC } from 'react';

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
}

const StatCard: FC<StatCardProps> = ({ title, value, icon: Icon }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4">
      <div className="bg-indigo-100 p-3 rounded-full">
        <Icon className="h-6 w-6 text-indigo-600" />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;
