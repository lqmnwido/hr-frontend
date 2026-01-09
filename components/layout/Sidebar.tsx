import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-slate-900 text-white p-4">
      <h1 className="text-xl font-bold mb-6">HR System</h1>
      <nav className="space-y-3">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/employees">Employees</Link>
        <Link href="/leave">Leave</Link>
        <Link href="/payroll">Payroll</Link>
      </nav>
    </aside>
  );
}
