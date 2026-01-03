'use client'
import Link from "next/link";
import { ReactNode, useContext } from "react";
import { UserContext } from "@/libs/context";

interface props {
    children: ReactNode;
    fallback?: ReactNode;
}

export default function AuthCheck({children, fallback}: props){
    const {username} = useContext(UserContext)

    return username ? children : fallback || <Link href="/enter">You must be signed in</Link>
}