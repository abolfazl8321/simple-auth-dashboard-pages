"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Input from "@/components/Input";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import styles from "@/components/auth.module.scss";
import Toast from '@/components/Toast';

const schema = z.object({
  phone: z
    .string()
    .regex(/^09\d{9}$/, "شماره موبایل باید ۱۱ رقم و با 09 شروع شود")
});

type FormData = z.infer<typeof schema>;

export default function AuthPage() {
  const router = useRouter();
  const [error, setError] = React.useState<string | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema)
  });

  const onSubmit = async (_data: FormData) => {
    try {
      const res = await fetch("https://randomuser.me/api/?results=1&nat=us");
      if (!res.ok) throw new Error("خطا در دریافت اطلاعات کاربر");
      const json = await res.json();
      const user = json.results?.[0] ?? { name: { first: "User" } };
      // ذخیره در localStorage
      localStorage.setItem("user", JSON.stringify(user));
      // هدایت به داشبورد
      router.push("/dashboard");
    } catch (err) {
      console.error("fetch user failed", err);
      setError("ارتباط با سرور برقرار نشد. لطفاً اتصال اینترنت خود را بررسی کنید و مجدداً تلاش کنید.");
    }
  };

  return (
    <div className={styles.authPage} dir="rtl">
      {error && <Toast message={error} onClose={() => setError(null)} />}
      <div className={styles.container}>
        <h1 className={styles.heading}>ورود به حساب کاربری</h1>
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <Input
            label="شماره موبایل"
            placeholder="مثال: 09123456789"
            {...register("phone")}
            error={errors.phone?.message as string | undefined}
            inputMode="numeric"
          />
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "در حال ورود..." : "ورود"}
          </Button>
        </form>
        <div className={styles.socialContainer}>
          <span className={styles.title}>ما را دنبال کنید</span>
          <div className={styles.socialButtons}>
            <Button variant="social">
              <svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 488 512">
                <path d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z" />
              </svg>
            </Button>
            <Button variant="social">
              <svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 384 512">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
              </svg>
            </Button>
            <Button variant="social">
              <svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 512 512">
                <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

