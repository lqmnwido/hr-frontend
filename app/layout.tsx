"use client";

import { useEffect } from 'react';
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SideBar from '@/components/layout/SideBar';
import NavBar from '@/components/layout/NavBar';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const router = useRouter();
  const { isLoggedIn, isHydrated } = useAuthStore();

  useEffect(() => {
    if (isHydrated && !isLoggedIn && pathname !== '/login') {
      router.push('/login');
    }
  }, [isHydrated, isLoggedIn, pathname, router]);

  const showAppShell = isHydrated && isLoggedIn && pathname !== '/login';

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex`}>
        {!isHydrated ? (
          <div>Loading...</div>
        ) : showAppShell ? (
          <>
            <SideBar />
            <div className="flex-1 flex flex-col">
              <NavBar />
              <main className="flex-1 overflow-y-auto">
                {children}
              </main>
            </div>
          </>
        ) : (
          <div className="w-full">{children}</div>
        )}
      </body>
    </html>
  );
}
