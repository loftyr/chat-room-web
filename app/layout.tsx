import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";
import { cookies } from "next/headers";
import { UsernameProvider } from "@/provider/username-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ChatRoom",
  description: "Simple chatroom application",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const username = cookieStore.get("username")?.value || "";

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <UsernameProvider username={username}>
          <div className="drawer lg:drawer-open">
            <input id="room-drawer" type="checkbox" className="drawer-toggle" />

            {/* MAIN */}
            <div className="drawer-content flex flex-col h-screen">
              {children}
            </div>

            {/* SIDEBAR */}
            <div className="drawer-side">
              <label htmlFor="room-drawer" className="drawer-overlay"></label>
              <Sidebar />
            </div>
          </div>
        </UsernameProvider>
      </body>
    </html>
  );
}
