import { Note } from "../types";
import NoteCard from "./NoteCard";

type NotesCanvasProps = {
  notes: Note[];
};

export default function NotesCanvas({ notes }: NotesCanvasProps) {
  return (
    <div className="relative w-full h-screen bg-gray-100">
      {notes.map((note) => (
        <NoteCard note={note} key={note.id} />
      ))}
    </div>
  );
}
