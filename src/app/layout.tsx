import type { Metadata } from "next";
import "./globals.css";
import { CustomToaster } from "@/components/CustomToaster";
import { QueryProvider } from "@/components/QueryProvider";

export const metadata: Metadata = {
  title: "AI Interview Coach",
  description: "Practice interviews with AI-powered feedback",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>
          {children}
        </QueryProvider>
        <CustomToaster />
      </body>
    </html>
  );
}
