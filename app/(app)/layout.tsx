import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getSessionUser } from '@/lib/auth';
import { MENU } from '@/lib/tables';
import LogoutButton from '@/components/LogoutButton';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect('/login');
  return (
    <div className="layout">
      <aside className="sidebar">
        <h1>Aline &amp; Desidério</h1>
        <small>Refrigeração • Gestão</small>
        {MENU.map((m) => (
          <Link key={m.href} href={m.href}>
            {m.label}
          </Link>
        ))}
        <div style={{ marginTop: 20, padding: '0 8px' }}>
          <div className="muted" style={{ fontSize: 13, marginBottom: 8 }}>
            {user.name || user.email}
          </div>
          <LogoutButton />
        </div>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}
