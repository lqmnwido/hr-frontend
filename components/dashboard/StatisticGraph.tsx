import { FC } from 'react';
import clsx from 'clsx';

interface StatisticGraphProps {
  className?: string;
}

const data = [
  { name: 'Jan', value: 30 },
  { name: 'Feb', value: 45 },
  { name: 'Mar', value: 60 },
  { name: 'Apr', value: 50 },
  { name: 'May', value: 70 },
  { name: 'Jun', value: 85 },
];

const StatisticGraph: FC<StatisticGraphProps> = ({ className }) => {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className={clsx("bg-white p-6 rounded-lg shadow-md h-96 flex flex-col", className)}>
      <h3 className="text-xl font-bold text-gray-900 mb-4">Employee Onboarding</h3>
      <div className="flex justify-between items-end flex-grow">
        {data.map((item) => (
          <div key={item.name} className="flex flex-col items-center w-1/12">
            <div 
              className="w-full bg-indigo-500 rounded-t-md"
              style={{ height: `${(item.value / maxValue) * 100}%` }}
            ></div>
            <span className="text-sm text-gray-800 mt-2">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatisticGraph;
