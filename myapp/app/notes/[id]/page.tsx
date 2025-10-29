import styles from "../note.module.css";
import DeleteNote from "./DeleteNote";

async function getNote(noteId: string) {
    const res = await fetch(
        `http://127.0.0.1:8090/api/collections/notes/records/${noteId}`,
        {
            next: { revalidate: 10 }, // refetch when older than certain number of seconds
        }
    )
    const data = await res.json();
    return data;
}

export default async function NotePage({ params }: any) {
    const note = await getNote(params.id);

    return (
        <div>
            <h1>notes/{params.id}</h1>
            <div className={styles.note}>
                <h3>{note.title}</h3>
                <h5>{note.content}</h5>
                <p>{note.created}</p>
            </div>
            <DeleteNote noteId={params.id} />
        </div>
    )
}