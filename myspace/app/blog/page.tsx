import { cookies } from "next/headers";
import Link from "next/link";

interface Post {
    title: string;
    content: string;
    slug: string;
}

export default async function BlogPage() {
    // deduped
    const cookieStore = await cookies();
    const posts: Post[] = await fetch("http://localhost:3000/api/content", {
        headers: {
            Cookie: cookieStore.toString(),
        }
    }).then(
        (res) => res.json()
    );

    return (
        <div>
            <h1>Blogs</h1>
            <ul>
                {posts.map((p, i) => {
                    return (
                        <li key={i}>
                            <Link href={`http://localhost:3000/blog/${p.slug}`}>{p.title}</Link>
                        </li>
                    )
                })}
            </ul>
        </div>
    );
}