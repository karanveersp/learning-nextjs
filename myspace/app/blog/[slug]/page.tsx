import { cookies } from "next/headers";

export const revalidate = 420;

interface Post {
    title: string;
    content: string;
    slug: string;
}

interface Props {
    params: { slug: string }
}

export async function generateStaticParams() {
    const posts: Post[] = await fetch("http://localhost:3000/api/content").then(
        (res) => {
            console.log("static fired - will fail API auth since no cookies available at build time")
            return res.json()
        }
    );
    return posts.map((post) => ({
        slug: post.slug
    }));
}

export default async function BlogPostPage(props: Props) {
    const { params } = await props;
    const { slug } = await params;
    // deduped
    const cookieStore = await cookies();
    const posts: Post[] = await fetch("http://localhost:3000/api/content", {
        headers: {
            Cookie: cookieStore.toString(),
        }
    }).then(
        (res) => res.json()
    );
    const post = posts.find((post) => post.slug === slug)!;

    return (
        <div>
            <h1>{post.title}</h1>
            <p>{post.content}</p>
        </div>
    );
}