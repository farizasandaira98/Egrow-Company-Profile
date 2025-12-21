"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopbar } from "./AdminTopbar";
import { PageTransition } from "@/components/motion/PageTransition";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-bg text-text">
      <div className="flex">
        <AdminSidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <div className="min-w-0 flex-1">
          <AdminTopbar onMenu={() => setSidebarOpen(true)} />
          <main className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
            <PageTransition>{children}</PageTransition>
          </main>
        </div>
      </div>

      {sidebarOpen ? (
        <button
          type="button"
          aria-label="Tutup sidebar"
          onClick={() => setSidebarOpen(false)}
          className={cn(
            "fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden",
          )}
        />
      ) : null}
    </div>
  );
}
