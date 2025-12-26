
import React, { useState, useEffect } from 'react';
import { Book, User, BookStatus } from '../types';
import { storageService } from '../services/storageService';
import BookCard from '../components/BookCard';

interface BookListPageProps {
  user: User;
}

const BookListPage: React.FC<BookListPageProps> = ({ user }) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<BookStatus | 'all'>('all');

  useEffect(() => {
    const loadedBooks = storageService.getBooks(user.id);
    setBooks(loadedBooks);
  }, [user.id]);

  const toggleFavorite = (id: string) => {
    const book = books.find(b => b.id === id);
    if (book) {
      const updated = { ...book, is_favorite: !book.is_favorite };
      storageService.upsertBook(updated);
      setBooks(books.map(b => b.id === id ? updated : b));
    }
  };

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase()) || 
                          book.author.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || book.status === filter;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: books.length,
    reading: books.filter(b => b.status === 'reading').length,
    read: books.filter(b => b.status === 'read').length,
    want: books.filter(b => b.status === 'want_to_read').length,
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Books</h1>
          <p className="text-slate-500 mt-1">Manage your reading lists and discover your progress.</p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total</p>
            <p className="text-xl font-bold text-slate-800">{stats.total}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-center">
            <p className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Active</p>
            <p className="text-xl font-bold text-slate-800">{stats.reading}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-center">
            <p className="text-[10px] font-bold text-green-400 uppercase tracking-wider">Read</p>
            <p className="text-xl font-bold text-slate-800">{stats.read}</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input 
            type="text"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:bg-white transition-all text-sm"
          />
        </div>
        <div className="flex gap-2">
          {(['all', 'want_to_read', 'reading', 'read'] as const).map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all ${
                filter === f 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              {f === 'all' ? 'All' : f.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBooks.map(book => (
            <BookCard key={book.id} book={book} onToggleFavorite={toggleFavorite} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
            <i className="fa-solid fa-book-open text-2xl"></i>
          </div>
          <h3 className="text-lg font-bold text-slate-800">No books found</h3>
          <p className="text-slate-500 mt-1 mb-6">Start by adding a new book to your list.</p>
          <a href="#/books/new" className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors">
            <i className="fa-solid fa-plus"></i>
            Add New Book
          </a>
        </div>
      )}
    </div>
  );
};

export default BookListPage;
