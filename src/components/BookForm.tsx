import React, { useState } from 'react';
import type { BookFormData, BookFormProps, BookStatus } from '../types/book';

const BookForm: React.FC<BookFormProps> = ({ onAdd, loading }) => {
  const [title, setTitle] = useState<string>('');
  const [author, setAuthor] = useState<string>('');
  const [status, setStatus] = useState<BookStatus>('Não lido');
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || !author.trim()) {
      setError('Preencha todos os campos obrigatórios.');
      return;
    }

    const newBook: BookFormData = {
      title: title.trim(),
      author: author.trim(),
      status,
    };

    try {
      await onAdd(newBook);
      setTitle('');
      setAuthor('');
      setStatus('Não lido');
    } catch {
      setError('Erro ao adicionar livro. Tente novamente.');
    }
  };

  return (
    <div className="book-form-card">
      <div className="form-header">
        <span className="form-icon">✦</span>
        <h2 className="form-title">Adicionar Livro</h2>
      </div>

      <form onSubmit={handleSubmit} className="book-form" noValidate>
        <div className="field-group">
          <label htmlFor="title" className="field-label">
            Título <span className="required">*</span>
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setTitle(e.target.value)
            }
            placeholder="Ex: Dom Casmurro"
            className="field-input"
            disabled={loading}
            maxLength={120}
          />
        </div>

        <div className="field-group">
          <label htmlFor="author" className="field-label">
            Autor <span className="required">*</span>
          </label>
          <input
            id="author"
            type="text"
            value={author}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setAuthor(e.target.value)
            }
            placeholder="Ex: Machado de Assis"
            className="field-input"
            disabled={loading}
            maxLength={100}
          />
        </div>

        <div className="field-group">
          <label htmlFor="status" className="field-label">
            Status
          </label>
          <select
            id="status"
            value={status}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setStatus(e.target.value as BookStatus)
            }
            className="field-select"
            disabled={loading}
          >
            <option value="Não lido">Não lido</option>
            <option value="Lido">Lido</option>
          </select>
        </div>

        {error && <p className="form-error">⚠ {error}</p>}

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? (
            <span className="btn-loading">
              <span className="spinner" />
              Adicionando...
            </span>
          ) : (
            '+ Adicionar ao Catálogo'
          )}
        </button>
      </form>
    </div>
  );
};

export default BookForm;
