'use client'
import Link from "next/link";
import { useContext } from "react";
import { UserContext } from "../libs/context";

export default function Navbar() {
    // const user = null; // Replace with actual user fetching logic
    // const username = null; // Replace with actual username fetching logic
    const { user, username } = useContext(UserContext);

    return (
        <nav className="navbar">
            <ul>
                <li>
                    <Link href="/">
                        <button className="btn-logo">FEED</button>
                    </Link>
                </li>
                {/* user is signed-in and has username */}
                {username &&(
                    <>
                        <li className="push-left">
                            <Link href="/admin">
                                <button className="btn-blue">Write Posts</button>
                            </Link>
                        </li>
                        <li>
                            <Link href={`/${username}`}>
                                <img src={user?.photoURL || '/hacker.png'} alt="Profile" />
                            </Link>
                        </li>
                    </>
                )}
                {/* user is not signed in or has no username */}
                {!username && (
                    <li>
                        <Link href="/enter">
                            <button className="btn-blue">Log in</button>
                        </Link>
                    </li>
                )}
                {/* <li><Link href="/enter">Enter</Link></li> */}
                {/* <li><Link href="/admin">Admin</Link></li> */}
            </ul>
        </nav>
    );
}