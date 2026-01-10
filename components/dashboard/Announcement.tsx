import { FC } from 'react';

export const announcements = [ // Exporting the array
  { id: 1, title: 'New Company Policy', content: 'Please review the updated company policy on remote work.', date: '2026-01-15' },
  { id: 2, title: 'Holiday Schedule', content: 'The office will be closed on July 4th for Independence Day.', date: '2026-07-04' },
  { id: 3, title: 'Team Building Event', content: 'Join us for a fun team-building event next Friday!', date: '2026-01-23' },
];

const Announcement: FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Announcements</h3>
      <ul className="space-y-4">
        {announcements.map(announcement => (
          <li key={announcement.id}>
            <h4 className="font-semibold text-gray-800">{announcement.title}</h4>
            <p className="text-sm text-gray-600">{announcement.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Announcement;
