'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function Home() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      router.replace(user ? '/dashboard' : '/auth/login');
    }
  }, [user, isLoading, router]);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#FEF2E8',
    }}>
      <div style={{
        background: '#FD9745',
        border: '3px solid #000',
        boxShadow: '5px 5px 0 #000',
        padding: '24px 40px',
        fontWeight: 800,
        fontSize: '20px',
      }}>
        Loading ML⚡DASH...
      </div>
    </div>
  );
}