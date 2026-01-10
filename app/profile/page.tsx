"use client";

import PageHeader from "@/components/layout/PageHeader";

export default function ProfilePage() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <PageHeader title="Profile" subtitle="Manage your personal information" />
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p>Profile page content goes here.</p>
      </div>
    </div>
  );
}
