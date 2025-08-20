"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "@/components/dashboard.module.scss";

interface UserData {
  name: {
    first: string;
    last?: string;
  };
  email?: string;
  picture?: {
    large?: string;
    medium?: string;
    thumbnail?: string;
  };
  login?: {
    username?: string;
  };
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.replace("/auth");
      return;
    }
    try {
      setUser(JSON.parse(userData) as UserData);
    } catch {
      router.replace("/auth");
    }
    setMounted(true);
  }, [router]);

  if (!mounted) return null;

  return (
    <div className={styles.dashboard}>
      <div className={styles.welcomeCard}>
        <div className={styles.welcomeIcon}>👋</div>
        <h1 className={styles.welcomeTitle}>
          خوش آمدید
          <span className={styles.userName}>
            {(user?.name?.first || "") + (user?.name?.last ? " " + user.name.last : "") || "کاربر"}
          </span>
        </h1>
        <p className={styles.welcomeText}>به پنل کاربری خود خوش آمدید</p>
      </div>
    </div>
  );
}
