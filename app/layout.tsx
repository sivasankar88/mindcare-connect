import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MindCare Connect",
  description:
    "Book licensed psychologists & therapists online for confidential mental health counseling. Easy scheduling—your wellness starts here.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>{children}</body>
    </html>
  );
}
