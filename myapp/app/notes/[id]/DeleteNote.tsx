"use client";

import { useRouter } from "next/navigation";
import styles from "../note.module.css";

export default function DeleteNote({ noteId }: { noteId: string }) {
    const router = useRouter();

    const deleteNote = async () => {
        if (!confirm("Are you sure you want to delete this note?")) {
            return;
        }

        try {
            const res = await fetch(
                `http://127.0.0.1:8090/api/collections/notes/records/${noteId}`,
                {
                    method: "DELETE",
                }
            );

            if (res.ok) {
                router.push("/notes");
                router.refresh();
            } else {
                console.error("Failed to delete note");
                alert("Failed to delete note. Please try again.");
            }
        } catch (error) {
            console.error("Error deleting note:", error);
            alert("Error deleting note. Please try again.");
        }
    };

    return (
        <button onClick={deleteNote} className={styles.deleteButton}>
            Delete Note
        </button>
    );
}
