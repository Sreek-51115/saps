import type { Metadata } from "next";
import "./globals.css";
import StarField from "@/components/StarField";
import Navigation from "@/components/Navigation";
import { SessionProvider } from "@/components/SessionProvider";

export const metadata: Metadata = {
    title: "ASTRONET - Explore the Cosmos | St. Joseph's Astrophysical Society",
    description: "Join SAPS to explore the wonders of the universe through telescope observations, educational programs, and community events.",
    keywords: ["astronomy", "astrophysics", "telescope", "space", "cosmos", "SAPS"],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="font-sans antialiased">
                <SessionProvider>
                    <StarField />
                    <Navigation />
                    <main className="relative z-10">
                        {children}
                    </main>
                </SessionProvider>
            </body>
        </html>
    );
}
