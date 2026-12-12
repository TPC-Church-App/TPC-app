// apps/admin/app/dashboard/_components/DashboardShell.tsx
'use client';

import { useState } from 'react';
import PageHeader from './PageHeader';
import MobileSidebar from './MobileSidebar';

export default function DashboardShell({
  children,
  role,
  fullName,
  roleLabel,
  initials,
  announcements,
}: {
  children: React.ReactNode;
  role: string;
  fullName: string;
  roleLabel: string;
  initials: string;
  announcements: any[];
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-brand-ivory font-sans overflow-hidden">
      {/* Pass the state to the Sidebar */}
      <MobileSidebar
        role={role}
        fullName={fullName}
        roleLabel={roleLabel}
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

      <main className="flex-1 flex flex-col min-w-0">
        {/* Pass the open function to the Header */}
        <PageHeader
          fullName={fullName}
          roleLabel={roleLabel}
          initials={initials}
          recentAnnouncements={announcements}
          onMenuClick={() => setIsMenuOpen(true)}
        />
        <div className="flex-1 overflow-y-auto p-4 md:p-6">{children}</div>
      </main>
    </div>
  );
}
