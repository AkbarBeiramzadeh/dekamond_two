"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Input from "@/components/ui/Input/Input";
import Button from "@/components/ui/Button/Button";
import { loginSchema } from "@/lib/validation";
import { ZodError } from "zod";
import styles from "./auth.module.scss";
import { useAuth } from "@/hooks/useAuth";

export default function AuthPage() {
    const router = useRouter();
    const { login } = useAuth();

    const [phone, setPhone] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        // validate separately
        try {
            loginSchema.parse({ phone });
            setError(null);
        } catch (err) {
            if (err instanceof ZodError) {
                setError(err.issues[0]?.message || "Invalid phone number");
            } else {
                setError("Unexpected validation error");
            }
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("https://randomuser.me/api/?results=1&nat=us");
            // if (!res.ok) throw new Error("Network response was not ok");
            if (!res.ok) {
                setError("Failed to fetch user data");
                setLoading(false);
                return;
            }

            const data = await res.json();
            const user = data.results[0];

            login({
                name: { first: user.name.first, last: user.name.last },
                email: user.email,
                phone: user.phone,
            });

            router.push("/dashboard");
        } catch (err) {
            console.error(err);
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };



    return (
        <div className={styles.authContainer}>
            <h1>Login</h1>
            <Input
                type="text"
                placeholder="Iranian Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                error={error || undefined}
            />
            <Button onClick={handleLogin} loading={loading}>
                Login
            </Button>
        </div>
    );
}
