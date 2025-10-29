import { Metadata } from "next";

export const dynamic = "force-static";


// Metadata for SEO
export const metadata: Metadata = {
    title: "About Us",
    description: "We are a social media company",
}

// Default server component
export default async function About() {
    return (
        <main>
            <h1>About</h1>
            <p>We are a social media company!</p>
        </main>
    )
}