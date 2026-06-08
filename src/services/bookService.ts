import axios from 'axios';
import type { Book, BookFormData, BookStatus } from '../types/book';

const API_URL = 'https://crudcrud.com/api/1c09a67e6fc141d3b4b431cdfbadbce4/livros'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// GET - Listar todos os livros
export async function fetchBooks(): Promise<Book[]> {
  try {
    const response = await api.get<Book[]>('');
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar livros:', error);
    throw new Error('Não foi possível carregar os livros.');
  }
}

// POST - Adicionar novo livro
export async function createBook(data: BookFormData): Promise<Book> {
  try {
    const response = await api.post<Book>('', data);
    return response.data;
  } catch (error) {
    console.error('Erro ao criar livro:', error);
    throw new Error('Não foi possível adicionar o livro.');
  }
}

// DELETE - Remover livro
export async function deleteBook(id: string): Promise<void> {
  try {
    await api.delete(`/${id}`);
  } catch (error) {
    console.error('Erro ao deletar livro:', error);
    throw new Error('Não foi possível remover o livro.');
  }
}

// PUT - Atualizar status do livro
export async function updateBookStatus(
  id: string,
  book: Omit<Book, '_id'>,
  newStatus: BookStatus
): Promise<void> {
  try {
    await api.put(`/${id}`, { ...book, status: newStatus });
  } catch (error) {
    console.error('Erro ao atualizar livro:', error);
    throw new Error('Não foi possível atualizar o status do livro.');
  }
}
