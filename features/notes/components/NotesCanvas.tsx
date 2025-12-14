import { Note } from "../types";
import NoteCard from "./NoteCard";

type NotesCanvasProps = {
  notes: Note[];
  updateNote: (id: string, updatedFields: Partial<Note>) => void;
};

export default function NotesCanvas({ notes, updateNote }: NotesCanvasProps) {
  return (
    <div className="relative w-full h-screen bg-gray-100">
      {notes.map((note) => (
        <NoteCard note={note} key={note.id} updateNote={updateNote} />
      ))}
    </div>
  );
}
