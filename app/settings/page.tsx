"use client";

import PageHeader from "@/components/layout/PageHeader";
import SettingsRow from "@/components/settings/SettingsRow";

export default function SettingsPage() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <PageHeader title="Settings and Privacy" subtitle="Manage your account settings and preferences" />
      <div className="bg-white p-6 rounded-lg shadow-md">
        <SettingsRow 
          title="Enable Two-Factor Authentication"
          description="Add an extra layer of security to your account."
          initialChecked={true}
        />
        <SettingsRow 
          title="Receive Email Notifications"
          description="Get notified about important activities in your account."
          initialChecked={true}
        />
        <SettingsRow 
          title="Allow Public Profile"
          description="Make your profile visible to others in the organization."
          initialChecked={false}
        />
      </div>
    </div>
  );
}
