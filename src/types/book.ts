// Estrutura de um livro retornado pela API
export interface Book {
  _id: string;
  title: string;
  author: string;
  status: BookStatus;
}

// Status possíveis de um livro
export type BookStatus = 'Lido' | 'Não lido';

// Dados do formulário (sem _id, pois ainda não existe na API)
export type BookFormData = Omit<Book, '_id'>;

// Props dos componentes
export interface BookListProps {
  books: Book[];
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, currentStatus: BookStatus) => void;
  loading: boolean;
}

export interface BookItemProps {
  book: Book;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, currentStatus: BookStatus) => void;
}

export interface BookFormProps {
  onAdd: (data: BookFormData) => Promise<void>;
  loading: boolean;
}

// Resposta da API ao criar um livro
export interface ApiBook extends BookFormData {
  _id: string;
}
