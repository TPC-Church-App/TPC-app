// apps/admin/app/dashboard/_components/MobileSidebar.tsx
'use client';

import Image from 'next/image';
import {
  X,
  Users,
  Calendar,
  DollarSign,
  Settings,
  Megaphone,
  CalendarDays,
  ShieldAlert,
} from 'lucide-react';
import SidebarLink from './SidebarLink';
import SignOutButton from './SignOutButton';

export default function MobileSidebar({
  role,
  fullName,
  roleLabel,
  isOpen,
  onClose,
}: {
  role: string;
  fullName: string;
  roleLabel: string;
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {/* Overlay (Background Dimmer) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sliding Drawer */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-[#1F1F1F] text-white z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:static md:flex md:flex-col flex shadow-xl md:shadow-none`}
      >
        <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-5">
          <div className="flex items-center gap-3">
            <Image
              src="/tpc-logo.png"
              alt="TPC"
              width={40}
              height={40}
              className="object-contain"
            />
            <div>
              <h2 className="text-lg font-bold text-white">TPC Admin</h2>
              <p className="text-xs text-gray-400">{fullName}</p>
            </div>
          </div>
          {/* Close Button (Mobile Only) */}
          <button
            className="md:hidden text-gray-400 hover:text-white"
            onClick={onClose}
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <SidebarLink
            href="/dashboard"
            icon={<Calendar size={18} />}
            label="Overview"
            exact
          />
          {['super_admin', 'pastor', 'usher'].includes(role) && (
            <SidebarLink
              href="/dashboard/members"
              icon={<Users size={18} />}
              label="Members"
            />
          )}
          {['super_admin', 'pastor'].includes(role) && (
            <SidebarLink
              href="/dashboard/announcements"
              icon={<Megaphone size={18} />}
              label="Announcements"
            />
          )}
          {['super_admin', 'pastor', 'finance'].includes(role) && (
            <SidebarLink
              href="/dashboard/offerings"
              icon={<DollarSign size={18} />}
              label="Offerings"
            />
          )}
          {['super_admin', 'pastor', 'usher'].includes(role) && (
            <SidebarLink
              href="/dashboard/services"
              icon={<CalendarDays size={18} />}
              label="Services"
            />
          )}
          {role === 'super_admin' && (
            <SidebarLink
              href="/dashboard/settings"
              icon={<Settings size={18} />}
              label="Settings"
            />
          )}
          {role === 'super_admin' && (
            <SidebarLink
              href="/dashboard/audit-logs"
              icon={<ShieldAlert size={18} />}
              label="Audit Logs"
            />
          )}
        </nav>

        <div className="border-t border-white/10 p-3">
          <div className="mb-3 flex items-center gap-2 rounded-lg bg-white/[0.04] px-3 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C9A24A]" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C9A24A]">
              {roleLabel}
            </span>
          </div>
          <SignOutButton />
        </div>
      </aside>
    </>
  );
}
