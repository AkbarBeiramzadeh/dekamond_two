"use client";
import { useRouter } from "next/navigation";
import styles from "./home.module.scss";
import Button from "@/components/ui/Button/Button";

export default function HomePage() {
  const router = useRouter();

  return (
      <main className={styles.home}>
        <div className={styles.hero}>
          <h1>Welcome to Our App 🚀</h1>
          <p>
            Experience a smooth and secure authentication flow built with Next.js,
            TypeScript, and SCSS Modules.
          </p>
          <Button onClick={() => router.push("/auth")}>Login</Button>
        </div>
      </main>
  );
}
