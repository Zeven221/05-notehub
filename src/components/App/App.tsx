import { useState } from "react";
import {createNote, deleteNote, fetchNotes} from "../../services/noteService";
import NoteList from "../NoteList/NoteList";
import css from "./App.module.css";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import Pagination from "../Pagination/Pagination";
import NotesModal from "../Modal/Modal";
import SearchBox from "../SearchBox/SearchBox";
import NoteForm from "../NoteForm/NoteForm";
import type { NoteFormValue } from "../../types/note";
import { useDebouncedCallback } from 'use-debounce';
function App() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const { data, isSuccess } = useQuery({
    queryKey: ["notes", currentPage, search],
    queryFn: () => fetchNotes({ page: currentPage, perPage: 12, search }),
    placeholderData: keepPreviousData
  });
  const mutation = useMutation({
    mutationFn: (body: NoteFormValue) => createNote(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    }
  })
  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteNote(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    }
  })
  const totalPages = data?.totalPages ?? 0;
  const setModalMenuClose = () => {
    setIsModalOpen(false);
  };
  const setModalMenuOpen = () => {
    setIsModalOpen(true);
  };
  const handleSeach = useDebouncedCallback((search: string) => {
        setSearch(search);
    setCurrentPage(1);
  },500);
  const handleSubmit = (info: NoteFormValue) => {
    setModalMenuClose()
    mutation.mutate(info);
  };
  const handleDelete = (id: string) => {
    deleteMutation.mutate(id)
  }
  return (
    <div className={css.app}>
      {isModalOpen && (
        <NotesModal
          onClose={setModalMenuClose}
          children={<NoteForm onSubmit={handleSubmit} onCancel={setModalMenuClose}></NoteForm>}
        ></NotesModal>
      )}
      <header className={css.toolbar}>
        <SearchBox onChangeValue={handleSeach}></SearchBox>
        {isSuccess && totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          ></Pagination>
        )}
        <button className={css.button} onClick={setModalMenuOpen}>
          Create note +
        </button>
      </header>
      {data! && data.notes.length > 0 && (
        <NoteList notes={data.notes} onBtnClick={handleDelete}></NoteList>
      )}
    </div>
  );
}

export default App;
