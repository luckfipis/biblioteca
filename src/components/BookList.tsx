import React from 'react';
import type { BookListProps } from '../types/book';
import BookItem from './BookItem';

const BookList: React.FC<BookListProps> = ({
  books,
  onDelete,
  onToggleStatus,
  loading,
}) => {
  const readCount = books.filter((b) => b.status === 'Lido').length;
  const unreadCount = books.filter((b) => b.status === 'Não lido').length;

  if (loading) {
    return (
      <div className="list-loading">
        <div className="loading-stack">
          <div className="loading-book" />
          <div className="loading-book" style={{ animationDelay: '0.15s' }} />
          <div className="loading-book" style={{ animationDelay: '0.3s' }} />
        </div>
        <p className="loading-text">Carregando catálogo...</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="list-empty">
        <div className="empty-icon">📚</div>
        <h3 className="empty-title">Catálogo vazio</h3>
        <p className="empty-subtitle">
          Adicione seu primeiro livro usando o formulário ao lado.
        </p>
      </div>
    );
  }

  return (
    <section className="book-list-section">
      <div className="list-header">
        <h2 className="list-title">Meu Catálogo</h2>
        <div className="list-stats">
          <span className="stat">
            <strong>{books.length}</strong> livros
          </span>
          <span className="stat-sep">·</span>
          <span className="stat read-stat">
            <strong>{readCount}</strong> lidos
          </span>
          <span className="stat-sep">·</span>
          <span className="stat unread-stat">
            <strong>{unreadCount}</strong> pendentes
          </span>
        </div>
      </div>

      <div className="book-grid">
        {books.map((book) => (
          <BookItem
            key={book._id}
            book={book}
            onDelete={onDelete}
            onToggleStatus={onToggleStatus}
          />
        ))}
      </div>
    </section>
  );
};

export default BookList;
