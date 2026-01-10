import { FC } from 'react';

const activities = [
  { id: 1, user: 'John Doe', action: 'applied for leave', time: '10 min ago' },
  { id: 2, user: 'Jane Smith', action: 'updated their profile', time: '1 hour ago' },
  { id: 3, user: 'Admin', action: 'approved a leave request', time: '2 hours ago' },
];

const RecentActivity: FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h3>
      <ul>
        {activities.map((activity) => (
          <li key={activity.id} className="border-b last:border-b-0 py-3">
            <p className="text-gray-800">
              <span className="font-semibold">{activity.user}</span> {activity.action}.
            </p>
            <p className="text-xs text-gray-500">{activity.time}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentActivity;
