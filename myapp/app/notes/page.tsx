import Link from "next/link";
import Pocketbase from "pocketbase";
import styles from "./note.module.css";
import CreateNote from "./CreateNote";

export const dynamic = "force-dynamic";
export const revalidate = 0;


async function getNotes() {
    try {
        const db = new Pocketbase("http://127.0.0.1:8090");
        const data = await db.collection("notes").getList();
        console.log("Fetched notes at", new Date().toISOString(), ":", data);
        return data?.items as any[];
    } catch (error) {
        console.error("Error fetching notes:", error);
        return [];
    }
}

export default async function NotesPage() {
    const notes = await getNotes();
    return (
        <div>
            <h1>Notes</h1>
            <div className={styles.notes}>
                {notes?.map((note) => {
                    return <Note key={note.id} note={note} />;
                })}
            </div>
            <CreateNote />
        </div>

    )
}

function Note({ note }: any) {
    const { id, title, content, created } = note || {};
    return (
        <Link href={`/notes/${id}`}>
            <div className={styles.note}>
                <h2>{title}</h2>
                <h5>{content}</h5>
                <p>{created}</p>
            </div>
        </Link>
    );
}