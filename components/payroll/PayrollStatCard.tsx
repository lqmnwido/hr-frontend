import { LucideIcon } from 'lucide-react';
import { FC } from 'react';

interface PayrollStatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
}

const PayrollStatCard: FC<PayrollStatCardProps> = ({ title, value, icon: Icon }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center space-x-4">
        <div className="bg-green-100 p-3 rounded-full">
          <Icon className="h-6 w-6 text-green-600" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );
};

export default PayrollStatCard;
