import { Note } from "../types";

type NoteCardProps = {
  note: Note;
};

export default function NoteCard({ note }: NoteCardProps) {
  return (
    <div
      className="absolute bg-yellow-200 shadow-md p-2 overflow-hidden"
      style={{
        left: note.x,
        top: note.y,
        width: note.width,
        height: note.height,
      }}
    >
      {note.content}
    </div>
  );
}
