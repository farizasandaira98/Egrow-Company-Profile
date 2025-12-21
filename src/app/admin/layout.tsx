import type { Metadata } from "next";
import * as React from "react";

export const metadata: Metadata = {
  title: {
    default: "Admin",
    template: "%s | Admin — Ergrow",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

