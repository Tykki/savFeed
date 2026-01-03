'use client'
import { createContext } from "react";
import { useUserData } from "@/libs/hooks";
import { User } from "@firebase/auth";

type Props = {
    children: React.ReactNode;
};

export const UserContext = createContext<{ user: undefined | null | {} | User, username: string | null }>({ user: null, username: null });

export default function AuthProvider({ children }: Props) {
    // const { user, username } = useUserData();
    const userData = useUserData();
    return <UserContext.Provider value={userData}>{children}</UserContext.Provider>;
    // const user = {}; // Replace with actual user fetching logic
    // const username = 'Supreme'; // Replace with actual username fetching logic
    // return <UserContext.Provider value={{ user, username }}>{children}</UserContext.Provider>;
}