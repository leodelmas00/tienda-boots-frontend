import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

const BASE = import.meta.env.VITE_API_URL || "http://localhost:3001/api";


export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    async function refreshUser() {
        const response = await fetch(`${BASE}/me`, {
            credentials: "include",
        });

        if (response.ok) {
            const data = await response.json();
            setUser(data.user);
        }
    }

    useEffect(() => {
        async function checkAuth() {
            try {
                await refreshUser();
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        checkAuth();
    }, []);

    function login(user) {
        setUser(user);
    }

    async function logout() {
        await fetch(`${BASE}/logout`, {
            method: "POST",
            credentials: "include",
        });

        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                refreshUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}