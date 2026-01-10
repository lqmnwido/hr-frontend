"use client";

import WelcomeHeader from '@/components/dashboard/WelcomeHeader';
import StatCard from '@/components/dashboard/StatCard';
import { Users, Calendar as CalendarIcon, ClipboardCheck } from 'lucide-react';
import RecentActivity from '@/components/dashboard/RecentActivity';
import StatisticGraph from '@/components/dashboard/StatisticGraph';
import Announcement, { announcements } from '@/components/dashboard/Announcement'; // Import announcements
import Calendar from '@/components/dashboard/Calendar';

export default function DashboardPage() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <WelcomeHeader name="Admin" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <StatCard title="Total Employees" value="124" icon={Users} />
        <StatCard title="On Leave Today" value="8" icon={CalendarIcon} />
        <StatCard title="Pending Approvals" value="3" icon={ClipboardCheck} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <StatisticGraph />
          <RecentActivity />
        </div>
        <div className="space-y-6">
          <Calendar events={announcements} /> {/* Pass announcements as events */}
          <Announcement />
        </div>
      </div>
    </div>
  );
}
