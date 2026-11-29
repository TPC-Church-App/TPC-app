// apps/admin/app/dashboard/_components/Sidebar.tsx
'use client';

import Image from 'next/image';
import {
  Users,
  Calendar,
  DollarSign,
  Settings,
  Megaphone,
  CalendarDays,
  ShieldAlert,
  X,
} from 'lucide-react';
import SidebarLink from './SidebarLink';
import SignOutButton from './SignOutButton';

type Props = {
  role: string;
  fullName: string;
  roleLabel: string;
  mobileOpen: boolean;
  onClose: () => void;
};

export default function Sidebar({
  role,
  fullName,
  roleLabel,
  mobileOpen,
  onClose,
}: Props) {
  const body = (
    <>
      <div className="pointer-events-none absolute inset-0 bg-sidebar-glow" />

      {/* Brand header */}
      <div className="relative flex items-center gap-3 border-b border-white/10 px-5 py-5">
        <div className="flex h-10 w-10 items-center justify-center">
          <Image
            src="/tpc-logo.png"
            alt="TPC"
            width={40}
            height={40}
            className="object-contain"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-bold tracking-tight text-white">
            TPC Admin
          </h2>
          <p className="truncate text-xs text-gray-400">{fullName}</p>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white md:hidden"
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="relative flex-1 space-y-1 overflow-y-auto px-3 py-4">
        <SidebarLink
          href="/dashboard"
          icon={<Calendar size={18} />}
          label="Overview"
          exact
          onNavigate={onClose}
        />

        {['super_admin', 'pastor', 'usher'].includes(role) && (
          <SidebarLink
            href="/dashboard/members"
            icon={<Users size={18} />}
            label="Members"
            onNavigate={onClose}
          />
        )}

        {['super_admin', 'pastor'].includes(role) && (
          <SidebarLink
            href="/dashboard/announcements"
            icon={<Megaphone size={18} />}
            label="Announcements"
            onNavigate={onClose}
          />
        )}

        {['super_admin', 'pastor', 'finance'].includes(role) && (
          <SidebarLink
            href="/dashboard/offerings"
            icon={<DollarSign size={18} />}
            label="Offerings"
            onNavigate={onClose}
          />
        )}

        {['super_admin', 'pastor', 'usher'].includes(role) && (
          <SidebarLink
            href="/dashboard/services"
            icon={<CalendarDays size={18} />}
            label="Services"
            onNavigate={onClose}
          />
        )}

        {role === 'super_admin' && (
          <SidebarLink
            href="/dashboard/settings"
            icon={<Settings size={18} />}
            label="Settings"
            onNavigate={onClose}
          />
        )}

        {role === 'super_admin' && (
          <SidebarLink
            href="/dashboard/audit-logs"
            icon={<ShieldAlert size={18} />}
            label="Audit Logs"
            onNavigate={onClose}
          />
        )}
      </nav>

      {/* Footer */}
      <div className="relative border-t border-white/10 p-3">
        <div className="mb-3 flex items-center gap-2 rounded-lg bg-white/[0.04] px-3 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C9A24A]" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C9A24A]">
            {roleLabel}
          </span>
        </div>
        <SignOutButton />
      </div>
    </>
  );

  return (
    <>
      {/* ───── MOBILE: off-canvas drawer (hidden ≥768px) ───── */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 flex-col border-r border-white/10 bg-[#1F1F1F] text-white shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {body}
      </aside>

      {/* ───── DESKTOP: static inline sidebar (hidden <768px) ───── */}
      <aside className="relative z-30 hidden h-screen w-64 shrink-0 flex-col border-r border-white/10 bg-[#1F1F1F] text-white md:flex">
        {body}
      </aside>
    </>
  );
}
