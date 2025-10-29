import { NextResponse } from "next/server";
import { auth } from "@/auth";

const posts = [
    {
        title: "Getting Started with React",
        slug: "getting-started-with-react",
        content:
            "React is a popular JavaScript library for building user interfaces. In this guide, we'll cover the basics of components, JSX, and state management.",
    },
    {
        title: "Understanding TypeScript Generics",
        slug: "understanding-typescript-generics",
        content:
            "Generics in TypeScript allow you to create reusable components that work with multiple types. Learn how to use them effectively in your projects.",
    },
    {
        title: "The Future of Web Development",
        slug: "future-of-web-development",
        content:
            "Explore the latest trends in web development including AI integration, WebAssembly, and the evolving landscape of frontend frameworks.",
    },
    {
        title: "CSS Grid vs Flexbox",
        slug: "css-grid-vs-flexbox",
        content:
            "When should you use CSS Grid and when is Flexbox more appropriate? This post breaks down the differences and use cases for each layout system.",
    },
    {
        title: "Building RESTful APIs with Node.js",
        slug: "building-restful-apis-nodejs",
        content:
            "Learn how to create robust REST APIs using Node.js, Express, and MongoDB. We'll cover routing, middleware, and best practices for API design.",
    },
    {
        title: "Introduction to Machine Learning",
        slug: "introduction-to-machine-learning",
        content:
            "A beginner-friendly overview of machine learning concepts, algorithms, and real-world applications. No advanced math required!",
    },
];

export async function GET() {
    const session = await auth();
    if (!session) {
        return NextResponse.json([], { status: 401 });
    }
    return NextResponse.json(posts);
}
