import React from "react";
import { Container } from "@/shared/Container";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata = {
  title: "تسجيل دخول الإدارة | المكتبة الإلكترونية لوزارة الأوقاف",
  description:
    "بوابة دخول إدارة المكتبة الإلكترونية لوزارة الأوقاف في الجمهورية العربية السورية.",
};

export default function LoginPage() {
  return (
    <main className="w-full py-10 sm:py-16 min-h-screen flex flex-col justify-center bg-background">
      <Container>
        <LoginForm />
      </Container>
    </main>
  );
}
