import { deleteNote } from "../../services/noteService";
import type { Note } from "../../types/note";
import css from "./NoteList.module.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
interface NoteListProps {
  notes: Note[];
}
export default function NoteList({notes}: NoteListProps) {
  const queryClient = useQueryClient();
   const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteNote(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });
  const handleBtnClick = (id: string) => {
    deleteMutation.mutate(id)
  }
 return (
    <ul className={css.list}>
      {notes.map((note) => (
        <li className={css.listItem} key={note.id}>
          <h2 className={css.title}>{note.title}</h2>
          <p className={css.content}>{note.content}</p>
          <div className={css.footer}>
            <span className={css.tag}>{note.tag}</span>
            <button className={css.button} onClick={() => handleBtnClick(note.id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}

