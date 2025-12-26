
import { Book, User } from '../types';

const STORAGE_KEYS = {
  BOOKS: 'lumina_books_data',
  USER: 'lumina_books_user'
};

export const storageService = {
  getCurrentUser: (): User | null => {
    const user = localStorage.getItem(STORAGE_KEYS.USER);
    return user ? JSON.parse(user) : null;
  },

  setUser: (user: User | null) => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  },

  getBooks: (userId: string): Book[] => {
    const books = localStorage.getItem(STORAGE_KEYS.BOOKS);
    const allBooks: Book[] = books ? JSON.parse(books) : [];
    return allBooks.filter(book => book.user_id === userId);
  },

  getBookById: (id: string, userId: string): Book | undefined => {
    const books = storageService.getBooks(userId);
    return books.find(book => book.id === id);
  },

  upsertBook: (book: Book) => {
    const books = localStorage.getItem(STORAGE_KEYS.BOOKS);
    const allBooks: Book[] = books ? JSON.parse(books) : [];
    const index = allBooks.findIndex(b => b.id === book.id);
    
    if (index >= 0) {
      allBooks[index] = book;
    } else {
      allBooks.push(book);
    }
    
    localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(allBooks));
  },

  deleteBook: (id: string) => {
    const books = localStorage.getItem(STORAGE_KEYS.BOOKS);
    const allBooks: Book[] = books ? JSON.parse(books) : [];
    const filtered = allBooks.filter(b => b.id !== id);
    localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(filtered));
  }
};
