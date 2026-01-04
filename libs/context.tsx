'use client'
import { createContext } from "react";
import { useUserData } from "@/libs/hooks";
import { User } from "@firebase/auth";


type Props = {
    children: React.ReactNode;
};

interface UserContextType {
    user: User | null | undefined;
    username: string | null;
}

export const UserContext = createContext<UserContextType>({
    user: null,
    username: null
});

export default function AuthProvider({ children }: Props) {
    // const { user, username } = useUserData();
    const userData = useUserData();
    return <UserContext.Provider value={userData}>{children}</UserContext.Provider>;
    // const user = {}; // Replace with actual user fetching logic
    // const username = 'Supreme'; // Replace with actual username fetching logic
    // return <UserContext.Provider value={{ user, username }}>{children}</UserContext.Provider>;
}