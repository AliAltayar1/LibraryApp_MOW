"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { isDashboardUser } from "@/lib/constants";
import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardNavbar } from "./DashboardNavbar";
import { Loader2, ShieldAlert } from "lucide-react";

export function DashboardLayoutShell({ children }) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const canAccessDashboard = isAuthenticated && isDashboardUser(user);

  useEffect(() => {
    if (!isLoading && !canAccessDashboard) {
      router.replace("/login");
    }
  }, [isLoading, canAccessDashboard, router]);

  // Loading state while verifying credentials
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-3">
          <Loader2 className="w-9 h-9 animate-spin text-primary mx-auto" />
          <p className="text-xs text-foreground-muted font-semibold">
            جاري التحقق من صلاحيات لوحة التحكم...
          </p>
        </div>
      </div>
    );
  }

  // Fallback while redirecting unauthenticated or normal users
  if (!canAccessDashboard) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="max-w-md w-full text-center space-y-3 animate-in fade-in">
          <ShieldAlert className="w-10 h-10 text-error mx-auto" />
          <h2 className="text-base font-bold text-foreground">
            غير مصرح بالوصول إلى لوحة التحكم
          </h2>
          <p className="text-xs text-foreground-muted">
            جاري إعادة توجيهك إلى تسجيل الدخول...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-background text-foreground selection:bg-secondary/20 selection:text-primary">
      {/* Isolated Dashboard Sidebar */}
      <DashboardSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <DashboardNavbar onMenuToggle={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-in fade-in duration-150">
          {children}
        </main>
      </div>
    </div>
  );
}
