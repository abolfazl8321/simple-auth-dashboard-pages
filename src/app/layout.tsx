import "./globals.scss";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authentication",
  description: "Login and registration page"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
