import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { api } from "../api/axios";
import UserContext from "./UserContext";
import type { User } from "./UserContext";

export const UserProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const fetchCurrentUser = useCallback(async () => {
        try {
            const response = await api.get("/users/me");
            setUser(response.data);
        } catch {
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCurrentUser();
    }, [fetchCurrentUser]);

    const login = useCallback(async () => {
        setIsLoading(true);
        await fetchCurrentUser();
    }, [fetchCurrentUser]);

    const logout = useCallback(async () => {
        try {
            await api.post("/auth/logout");
        } catch {
            // Ignore logout errors
        } finally {
            setUser(null);
        }
    }, []);

    return (
        <UserContext.Provider
            value={{
                user,
                setUser,
                isLoading,
                isAuthenticated: user !== null,
                login,
                logout,
            }}
        >
            {children}
        </UserContext.Provider>
    );
};
