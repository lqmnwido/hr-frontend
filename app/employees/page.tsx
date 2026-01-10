"use client";

import PageHeader from "@/components/layout/PageHeader";
import Table from "@/components/table/Table";
import { Plus } from "lucide-react";

const employees = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com', position: 'Software Engineer', department: 'Technology' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', position: 'HR Manager', department: 'Human Resources' },
  { id: 3, name: 'Peter Jones', email: 'peter.jones@example.com', position: 'Marketing Specialist', department: 'Marketing' },
  { id: 4, name: 'Susan Williams', email: 'susan.williams@example.com', position: 'Accountant', department: 'Finance' },
];

const columns = [
  { header: 'Name', accessor: 'name' },
  { header: 'Email', accessor: 'email' },
  { header: 'Position', accessor: 'position' },
  { header: 'Department', accessor: 'department' },
];

export default function EmployeesPage() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <PageHeader title="Employees" subtitle="Manage all employees in your organization">
        <button className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
          <Plus className="w-5 h-5" />
          <span>Add Employee</span>
        </button>
      </PageHeader>
      <Table columns={columns} data={employees} />
    </div>
  );
}
