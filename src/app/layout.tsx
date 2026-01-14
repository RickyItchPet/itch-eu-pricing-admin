import type { Metadata } from "next";
import React from "react";
import { AppProviders } from "./providers";

export const metadata: Metadata = {
  title: "Itch EU Pricing Admin",
  description: "Internal pricing admin",
  icons: { icon: "/favicon.svg" },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {

  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
