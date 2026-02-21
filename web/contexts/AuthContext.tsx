
"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { supabase } from "@/lib/supabase";

interface AuthContextType {
    user: FirebaseUser | null;
    loading: boolean;
    profile: any | null;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    profile: null,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<FirebaseUser | null>(null);
    const [profile, setProfile] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            setUser(firebaseUser);

            if (firebaseUser) {
                // Sync with Supabase users table
                const { data, error } = await supabase
                    .from("users")
                    .select("*")
                    .eq("id", firebaseUser.uid)
                    .single();

                if (error && error.code === "PGRST116") {
                    // User doesn't exist in Supabase, create them
                    const { data: newUser, error: createError } = await supabase
                        .from("users")
                        .insert([
                            {
                                id: firebaseUser.uid,
                                email: firebaseUser.email,
                                full_name: firebaseUser.displayName,
                                avatar_url: firebaseUser.photoURL,
                            },
                        ])
                        .select()
                        .single();

                    if (!createError) {
                        setProfile(newUser);
                    }
                } else if (data) {
                    setProfile(data);
                }
            } else {
                setProfile(null);
            }

            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading, profile }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
