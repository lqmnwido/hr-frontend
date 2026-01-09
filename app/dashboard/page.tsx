export default function DashboardPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <div className="grid grid-cols-3 gap-4">
        <div className="card">Total Employees</div>
        <div className="card">On Leave Today</div>
        <div className="card">Pending Approvals</div>
      </div>
    </div>
  );
}
