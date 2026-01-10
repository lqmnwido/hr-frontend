import { FC } from 'react';

interface WelcomeHeaderProps {
  name: string;
}

const WelcomeHeader: FC<WelcomeHeaderProps> = ({ name }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-2xl font-bold text-gray-900">Welcome back, {name}!</h2>
      <p className="text-gray-600">Here's what's happening with your team today.</p>
    </div>
  );
};

export default WelcomeHeader;
