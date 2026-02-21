'use client';

import Sidebar from '@/components/layout/Sidebar';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !user) {
            router.replace('/auth/login');
        }
    }, [user, isLoading, router]);

    if (isLoading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FEF2E8' }}>
                <div style={{ background: '#FD9745', border: '3px solid #000', boxShadow: '5px 5px 0 #000', padding: '20px 36px', fontWeight: 800, fontSize: '18px' }}>
                    Loading...
                </div>
            </div>
        );
    }

    if (!user) return null;

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />
            <main style={{ flex: 1, minHeight: '100vh', overflowY: 'auto', background: '#FEF2E8' }}>
                {children}
            </main>
        </div>
    );
}
