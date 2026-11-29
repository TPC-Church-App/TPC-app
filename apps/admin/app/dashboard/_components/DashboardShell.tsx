'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import PageHeader from './PageHeader';

type Props = {
  role: string;
  fullName: string;
  roleLabel: string;
  initials: string;
  recentAnnouncements: any[];
  children: React.ReactNode;
};

export default function DashboardShell({
  role,
  fullName,
  roleLabel,
  initials,
  recentAnnouncements,
  children,
}: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-brand-ivory font-sans">
      {/* Mobile backdrop — fades in, closes on tap */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar
        role={role}
        fullName={fullName}
        roleLabel={roleLabel}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <main className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        <PageHeader
          fullName={fullName}
          roleLabel={roleLabel}
          initials={initials}
          recentAnnouncements={recentAnnouncements}
          onMenuClick={() => setMobileOpen(true)}
        />
        <div className="flex-1 p-4 md:p-6">{children}</div>
      </main>
    </div>
  );
}
