"use client";

import { FC } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Wallet,
  Settings,
  LogOut,
} from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import clsx from 'clsx';

const navLinks = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Employees', href: '/employees', icon: Users },
  { name: 'Leave', href: '/leave', icon: CalendarDays },
  { name: 'Payroll', href: '/payroll', icon: Wallet },
];

const SideBar: FC = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-gray-800 text-white flex flex-col min-h-screen">
      <div className="flex items-center justify-center h-16 border-b border-gray-700">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <Image src="/file.svg" alt="2enHR Logo" width={32} height={32} />
          <span className="text-xl font-bold">2enHR</span>
        </Link>
      </div>
      <nav className="flex-1 px-2 py-4 space-y-2">
        {navLinks.map((link) => {
          const LinkIcon = link.icon;
          const isActive = pathname.startsWith(link.href);
          return (
            <Link
              key={link.name}
              href={link.href}
              className={clsx(
                'flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium',
                isActive
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white',
              )}
            >
              <LinkIcon className="w-5 h-5" />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default SideBar;
