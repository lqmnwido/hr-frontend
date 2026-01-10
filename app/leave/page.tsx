"use client";

import { useState } from 'react';
import PageHeader from "@/components/layout/PageHeader";
import Table from "@/components/table/Table";
import LeaveForm from '@/components/leave/LeaveForm';
import { Plus } from "lucide-react";
import clsx from 'clsx';

const leaveApplications = [
  { id: 1, leaveType: 'Annual', startDate: '2024-08-01', endDate: '2024-08-05', status: 'Approved' },
  { id: 2, leaveType: 'Sick', startDate: '2024-07-22', endDate: '2024-07-23', status: 'Pending' },
  { id: 3, leaveType: 'Unpaid', startDate: '2024-09-10', endDate: '2024-09-15', status: 'Rejected' },
];

const columns = [
  { header: 'Leave Type', accessor: 'leaveType' },
  { header: 'Start Date', accessor: 'startDate' },
  { header: 'End Date', accessor: 'endDate' },
  {
    header: 'Status',
    accessor: 'status',
    cell: (status: string) => (
      <span
        className={clsx('px-2 py-1 rounded-full text-xs font-semibold', {
          'bg-green-100 text-green-800': status === 'Approved',
          'bg-yellow-100 text-yellow-800': status === 'Pending',
          'bg-red-100 text-red-800': status === 'Rejected',
        })}
      >
        {status}
      </span>
    ),
  },
];

export default function LeavePage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <PageHeader title="Leave Management" subtitle="Apply for leave and view your application status">
        <button 
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
        >
          <Plus className="w-5 h-5" />
          <span>Apply for Leave</span>
        </button>
      </PageHeader>
      <Table columns={columns} data={leaveApplications} />
      <LeaveForm isOpen={showForm} onClose={() => setShowForm(false)} />
    </div>
  );
}
