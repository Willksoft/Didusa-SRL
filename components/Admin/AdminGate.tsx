'use client';
import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { supabase } from '../../supabaseClient';
import { useData } from '../../context/DataContext';
import { Login } from './Login';
import { AdminPanel } from './AdminPanel';

// Protected Route Wrapper using Real Supabase Auth
const ProtectedRoute = ({ children }: { children?: React.ReactNode }) => {
    const [session, setSession] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check active session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setLoading(false);
        });

        // Listen for changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        return () => subscription.unsubscribe();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="animate-spin text-primary w-10 h-10" />
            </div>
        );
    }

    if (!session) {
        // If no session, show Login component
        return <Login onLogin={() => {}} />; 
    }

    if (!children) return null;

    // Pass logout handler to children
    return React.cloneElement(children as React.ReactElement<any>, { 
        onLogout: async () => {
            await supabase.auth.signOut();
        } 
    });
};

/** Panel de administración: pide sesión y trabaja con datos frescos de la base. */
export default function AdminGate() {
  const { refresh } = useData();
  useEffect(() => { refresh(); }, []);
  return (
    <ProtectedRoute>
      <AdminPanel onLogout={() => {}} />
    </ProtectedRoute>
  );
}
