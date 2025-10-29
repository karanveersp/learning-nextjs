import Link from "next/link";
import React from "react";
import "./globals.css";
import styles from "./nav.module.css";

export const metadata = {
    title: "Notes App",
    description: "A simple post-it notes application",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>
                <nav className={styles.nav}>
                    <Link href="/" className={styles.navLink}><h2>Home</h2></Link>
                    <Link href="/notes" className={styles.navLink}><h2>Notes</h2></Link>
                </nav>
                {children}
            </body>
        </html>
    )
}