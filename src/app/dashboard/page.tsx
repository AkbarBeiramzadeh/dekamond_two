"use client";
// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { useAuth } from "@/hooks/useAuth";
import styles from "./dashboard.module.scss";
//
// export default function DashboardPage() {
//     const { user } = useAuth();
//     const router = useRouter();
//
//     useEffect(() => {
//         if (!user) {
//             router.push("/auth");
//         }
//     }, [user, router]);
//
//     if (!user) return null;
//
//     return (
//         <div className={styles.dashboard}>
//             <h1>Welcome to the Dashboard</h1>
//             <p>Hello, {user.name.first} {user.name.last}!</p>
//         </div>
//     );
// }

import {useAuth} from "@/hooks/useAuth";
import {useRouter} from "next/navigation";
import {useEffect} from "react";

export default function DashboardPage() {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push("/auth");
        }
    }, [user, loading, router]);

    if (loading) return <p>Loading...</p>;
    if (!user) return null;

    return (
        <div className={styles.dashboard}>
            <h1>Welcome to the Dashboard</h1>
            <p>Hello, {user.name.first} {user.name.last}!</p>
        </div>
    );
}

