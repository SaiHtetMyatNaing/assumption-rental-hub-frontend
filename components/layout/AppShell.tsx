'use client';
import { ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import Sidebar from './Sidebar';

function Shell({ children, role }: { children: ReactNode; role?: 'Admin' | 'Borrower' }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push('/login');
    if (!loading && user && role && user.role !== role) router.push(user.role === 'Admin' ? '/dashboard' : '/equipment');
  }, [user, loading, role]);

  if (loading) return <div className="loading-page"><div className="spinner" /></div>;
  if (!user) return null;

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">{children}</main>
    </div>
  );
}

export default function AppShell({ children, role }: { children: ReactNode; role?: 'Admin' | 'Borrower' }) {
  return (
    <AuthProvider>
      <Shell role={role}>{children}</Shell>
    </AuthProvider>
  );
}
