// apps/admin/app/dashboard/layout.tsx
import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import DashboardShell from './_components/DashboardShell';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, role')
    .eq('id', user.id)
    .single();

  const role = profile?.role || 'member';

  // 🚨 BLOCK UNAUTHORIZED ROLES
  if (!['super_admin', 'pastor', 'usher', 'finance'].includes(role)) {
    redirect('/login');
  }

  const { data: announcements } = await supabase
    .from('announcements')
    .select('id, title, body')
    .order('created_at', { ascending: false })
    .limit(3);

  const fullName = profile?.full_name || user.email || 'Admin';
  const roleLabel = role.replace('_', ' ');
  const initials =
    fullName
      .split(' ')
      .map((s: string) => s[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'A';

  return (
    <DashboardShell
      role={role}
      fullName={fullName}
      roleLabel={roleLabel}
      initials={initials}
      announcements={announcements || []}
    >
      {children}
    </DashboardShell>
  );
}
