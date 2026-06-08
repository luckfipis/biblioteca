import React from 'react';
import type { BookItemProps } from '../types/book';

const BookItem: React.FC<BookItemProps> = ({ book, onDelete, onToggleStatus }) => {
  const isRead = book.status === 'Lido';

  const handleDelete = () => {
    if (window.confirm(`Remover "${book.title}" do catálogo?`)) {
      onDelete(book._id);
    }
  };

  const handleToggle = () => {
    onToggleStatus(book._id, book.status);
  };

  return (
    <article className={`book-item ${isRead ? 'book-item--read' : 'book-item--unread'}`}>
      <div className="book-spine" />

      <div className="book-content">
        <div className="book-meta">
          <span className={`book-badge ${isRead ? 'badge--read' : 'badge--unread'}`}>
            {isRead ? '✓ Lido' : '◎ Não lido'}
          </span>
        </div>

        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">por {book.author}</p>
      </div>

      <div className="book-actions">
        <button
          className={`btn-toggle ${isRead ? 'btn-toggle--undo' : 'btn-toggle--read'}`}
          onClick={handleToggle}
          title={isRead ? 'Marcar como não lido' : 'Marcar como lido'}
        >
          {isRead ? '↩ Desmarcar' : '✓ Marcar lido'}
        </button>

        <button
          className="btn-delete"
          onClick={handleDelete}
          title="Remover livro"
        >
          ✕
        </button>
      </div>
    </article>
  );
};

export default BookItem;
