import { Note } from "../types";

type NoteCardProps = {
  note: Note;
  updateNote: (id: string, updatedFields: Partial<Note>) => void;
};

const minWidth = 100;
const minHeight = 100;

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

  function handleResizeNote(e: React.PointerEvent) {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);

    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = note.width;
    const startHeight = note.height;

    function onPointerMove(ev: PointerEvent) {
      const newWidth = Math.max(minWidth, startWidth + (ev.clientX - startX));
      const newHeight = Math.max(
        minHeight,
        startHeight + (ev.clientY - startY)
      );

      updateNote(note.id, {
        width: newWidth,
        height: newHeight,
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
      <div
        onPointerDown={handleResizeNote}
        className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize bg-yellow-400 hover:bg-yellow-500"
      />
    </div>
  );
}
