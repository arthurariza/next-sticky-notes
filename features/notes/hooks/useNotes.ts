"use client";

import { useState } from "react";
import { Note } from "../types";

const defaultWidth = 200;
const defaultHeight = 200;
const defaultX = 20;
const defaultY = 100;

const noteOne: Note = {
  id: "1",
  x: defaultX + 230,
  y: defaultY,
  width: defaultWidth,
  height: defaultHeight,
  content: "I'm a Note, try to drag me around!",
};

const noteTwo: Note = {
  id: "2",
  x: defaultX + 480,
  y: defaultY,
  width: defaultWidth,
  height: defaultHeight,
  content: "I'm a Note, try to resize me by dragging my bottom-right corner!",
};

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([noteOne, noteTwo]);

  function createNote(content: string) {
    const note: Note = {
      id: Date.now().toString(),
      x: defaultX,
      y: defaultY,
      width: defaultWidth,
      height: defaultHeight,
      content,
    };

    setNotes((n) => [...n, note]);
  }

  function updateNote(id: string, updatedFields: Partial<Note>) {
    setNotes((n) =>
      n.map((note) => (note.id === id ? { ...note, ...updatedFields } : note))
    );
  }

  return { notes, createNote, updateNote };
}
