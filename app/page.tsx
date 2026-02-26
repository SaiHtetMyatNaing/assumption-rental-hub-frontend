'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthProvider, useAuth } from '@/lib/AuthContext';

function Redirect() {
  const { user, loading } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!loading) {
      if (!user) router.push('/login');
      else if (user.role === 'Admin') router.push('/dashboard');
      else router.push('/equipment');
    }
  }, [user, loading]);
  return <div className="loading-page"><div className="spinner" /></div>;
}

export default function HomePage() {
  return <AuthProvider><Redirect /></AuthProvider>;
}
