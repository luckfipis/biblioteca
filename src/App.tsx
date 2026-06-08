import React, { useEffect, useState } from 'react';
import type { Book, BookFormData, BookStatus } from './types/book';
import {
  fetchBooks,
  createBook,
  deleteBook,
  updateBookStatus,
} from './services/bookService';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import './App.css';

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loadingList, setLoadingList] = useState<boolean>(true);
  const [loadingAdd, setLoadingAdd] = useState<boolean>(false);
  const [globalError, setGlobalError] = useState<string>('');

  // Carrega livros ao montar o componente
  useEffect(() => {
    const loadBooks = async () => {
      try {
        setLoadingList(true);
        const data = await fetchBooks();
        setBooks(data);
      } catch (err) {
        setGlobalError(
          'Não foi possível carregar os livros. Verifique se o endpoint da API está configurado corretamente em src/services/bookService.ts'
        );
      } finally {
        setLoadingList(false);
      }
    };

    loadBooks();
  }, []);

  // Adiciona livro
  const handleAdd = async (data: BookFormData): Promise<void> => {
    setLoadingAdd(true);
    setGlobalError('');
    try {
      const newBook = await createBook(data);
      setBooks((prev) => [newBook, ...prev]);
    } catch {
      throw new Error('Erro ao adicionar livro.');
    } finally {
      setLoadingAdd(false);
    }
  };

  // Remove livro
  const handleDelete = async (id: string): Promise<void> => {
    setGlobalError('');
    try {
      await deleteBook(id);
      setBooks((prev) => prev.filter((b) => b._id !== id));
    } catch {
      setGlobalError('Não foi possível remover o livro. Tente novamente.');
    }
  };

  // Alterna status (Lido / Não lido)
  const handleToggleStatus = async (
    id: string,
    currentStatus: BookStatus
  ): Promise<void> => {
    setGlobalError('');
    const newStatus: BookStatus =
      currentStatus === 'Lido' ? 'Não lido' : 'Lido';

    const book = books.find((b) => b._id === id);
    if (!book) return;

    // Atualiza otimisticamente na UI
    setBooks((prev) =>
      prev.map((b) => (b._id === id ? { ...b, status: newStatus } : b))
    );

    try {
      const { _id, ...bookData } = book;
      void _id;
      await updateBookStatus(id, bookData, newStatus);
    } catch {
      // Reverte em caso de erro
      setBooks((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status: currentStatus } : b))
      );
      setGlobalError('Não foi possível atualizar o status. Tente novamente.');
    }
  };

  return (
    <div className="app">
      {/* Background decorativo */}
      <div className="bg-decoration" aria-hidden="true">
        <div className="bg-circle bg-circle--1" />
        <div className="bg-circle bg-circle--2" />
        <div className="bg-grain" />
      </div>

      <header className="app-header">
        <div className="header-content">
          <div className="header-eyebrow">✦ Sua biblioteca pessoal</div>
          <h1 className="header-title">
            Catálogo de<br />
            <em>Livros</em>
          </h1>
          <p className="header-subtitle">
            Organize, registre e acompanhe suas leituras.
          </p>
        </div>
        <div className="header-ornament" aria-hidden="true">
          <span>📖</span>
        </div>
      </header>

      <main className="app-main">
        {globalError && (
          <div className="global-error" role="alert">
            <strong>⚠ Atenção:</strong> {globalError}
            <button
              className="error-dismiss"
              onClick={() => setGlobalError('')}
              aria-label="Fechar aviso"
            >
              ✕
            </button>
          </div>
        )}

        <div className="app-layout">
          <aside className="sidebar">
            <BookForm onAdd={handleAdd} loading={loadingAdd} />
          </aside>

          <div className="content">
            <BookList
              books={books}
              onDelete={handleDelete}
              onToggleStatus={handleToggleStatus}
              loading={loadingList}
            />
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>Catálogo de Livros · Feito com React + TypeScript + CrudCrud</p>
      </footer>
    </div>
  );
};

export default App;
