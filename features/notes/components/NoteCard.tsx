import { Note } from "../types";

type NoteCardProps = {
  note: Note;
  updateNote: (id: string, updatedFields: Partial<Note>) => void;
};

export default function NoteCard({ note, updateNote }: NoteCardProps) {
  function handleDragNote(e: React.PointerEvent) {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);

    const startX = e.clientX;
    const startY = e.clientY;
    const startNoteX = note.x;
    const startNoteY = note.y;

    function onPointerMove(ev: PointerEvent) {
      updateNote(note.id, {
        x: startNoteX + (ev.clientX - startX),
        y: startNoteY + (ev.clientY - startY),
      });
    }

    function onPointerUp() {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    }

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  }

  return (
    <div
      onPointerDown={handleDragNote}
      className="absolute bg-yellow-200 shadow-md p-2 overflow-hidden cursor-grab active:cursor-grabbing"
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
