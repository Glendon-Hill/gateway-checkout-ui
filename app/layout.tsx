import React from "react";

import localFont from "next/font/local";

import "../styles/global.css";

// Configure local self-hosted variable font mapping instances
const geistSans = localFont({
  src: "../public/fonts/Geist-VariableFont_wght.ttf",
  variable: "--font-sans",
  weight: "100 900", // Variable weight bounds
});

const geistMono = localFont({
  src: "../public/fonts/Geist-VariableFont_wght.ttf",
  variable: "--font-mono",
  weight: "100 900",
});

export const metadata = {
  title: "Gateway Checkout",
  description: "Role-Based Access Management Control Canvas",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
