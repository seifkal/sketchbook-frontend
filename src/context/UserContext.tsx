import { createContext, useContext } from "react";
import type { AvatarVariant } from "../utils/avatar";

export interface User {
    id: string;
    Username: string;
    email?: string;
    role?: "USER" | "GUEST" | "ADMIN";
    avatarColors?: string[];
    avatarVariant?: AvatarVariant;
}

export interface UserContextType {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: () => Promise<void>;
    logout: () => Promise<void>;
}

const userContext = createContext<UserContextType | null>(null);

export const useUser = (): UserContextType => {
    const context = useContext(userContext);
    if (context === null) {
        throw new Error("useUser must be used within a UserProvider");
    }
    return context;
};

export default userContext;
