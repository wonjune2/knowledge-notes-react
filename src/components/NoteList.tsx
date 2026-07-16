import NoteCard from "./NoteCard";
import type { Note } from "../types/note";

type NoteListProps = {
    notes: Note[];
    onReadMore: (note: Note) => void;
    onEdit: (note: Note) => void;
    onDelete: (noteId: number) => void;
}

