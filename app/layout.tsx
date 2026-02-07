import type { Metadata } from "next";
import "./global.css";

export const metadata: Metadata = {
  title: "Interview Platform Dashboard",
  description: "Real-time AI voice agent interview platform dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#020408] text-[#dddfff] antialiased">
        {children}
      </body>
    </html>
  );
}
