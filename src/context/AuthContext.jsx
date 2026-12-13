import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

const AuthContext = createContext({
    user: null,
    loading: true,
    signUp: async () => ({ data: null, error: new Error('Auth provider is not ready') }),
    signIn: async () => ({ data: null, error: new Error('Auth provider is not ready') }),
    signOut: async () => ({ error: new Error('Auth provider is not ready') }),
});

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        // Subscribe first so auth changes during initial session loading are not missed.
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (mounted) {
                setUser(session?.user ?? null);
                setLoading(false);
            }
        });

        const loadInitialSession = async () => {
            try {
                const { data, error } = await supabase.auth.getSession();
                if (error) throw error;
                if (mounted) setUser(data.session?.user ?? null);
            } catch (error) {
                console.error('Unable to restore StudyShare session:', error);
                if (mounted) setUser(null);
            } finally {
                if (mounted) setLoading(false);
            }
        };

        loadInitialSession();

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, []);

    const value = {
        user,
        loading,
        signUp: (credentials) => supabase.auth.signUp(credentials),
        signIn: (credentials) => supabase.auth.signInWithPassword(credentials),
        signOut: () => supabase.auth.signOut(),
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
