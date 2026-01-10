"use client";

import PageHeader from "@/components/layout/PageHeader";
import PayrollSummary from "@/components/payroll/PayrollSummary";
import Table from "@/components/table/Table";

const payrollHistory = [
  { id: 1, payPeriod: '2024-07-01 to 2024-07-15', payDate: '2024-07-20', amount: '$4,500.00' },
  { id: 2, payPeriod: '2024-06-16 to 2024-06-30', payDate: '2024-07-05', amount: '$4,450.00' },
  { id: 3, payPeriod: '2024-06-01 to 2024-06-15', payDate: '2024-06-20', amount: '$4,550.00' },
];

const columns = [
  { header: 'Pay Period', accessor: 'payPeriod' },
  { header: 'Pay Date', accessor: 'payDate' },
  { header: 'Amount', accessor: 'amount' },
];

export default function PayrollPage() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <PageHeader title="Payroll" subtitle="Manage your company's payroll" />
      <PayrollSummary />
      <div className="mt-6">
        <Table columns={columns} data={payrollHistory} title="Payroll History" />
      </div>
    </div>
  );
}
