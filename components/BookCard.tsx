
import React from 'react';
import { Book, BookStatus } from '../types';

interface BookCardProps {
  book: Book;
  onToggleFavorite: (id: string) => void;
}

const statusConfig: Record<BookStatus, { label: string; color: string; bg: string }> = {
  want_to_read: { label: 'Want to Read', color: 'text-slate-600', bg: 'bg-slate-100' },
  reading: { label: 'Reading', color: 'text-indigo-600', bg: 'bg-indigo-50' },
  read: { label: 'Read', color: 'text-green-600', bg: 'bg-green-50' }
};

const BookCard: React.FC<BookCardProps> = ({ book, onToggleFavorite }) => {
  const status = statusConfig[book.status];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow group relative overflow-hidden">
      <div className="flex justify-between items-start mb-4">
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.color}`}>
          {status.label}
        </span>
        <button 
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(book.id);
          }}
          className={`transition-colors z-10 ${book.is_favorite ? 'text-amber-400' : 'text-slate-300 hover:text-amber-300'}`}
        >
          <i className={`fa-solid fa-star`}></i>
        </button>
      </div>

      <a href={`#/books/${book.id}`} className="block">
        <h3 className="text-lg font-bold text-slate-800 line-clamp-1 mb-1 group-hover:text-indigo-600 transition-colors">
          {book.title}
        </h3>
        <p className="text-sm text-slate-500 mb-4">{book.author || 'Unknown Author'}</p>
        
        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <i 
              key={i} 
              className={`fa-solid fa-star text-xs ${i < book.rating ? 'text-amber-400' : 'text-slate-200'}`}
            ></i>
          ))}
        </div>

        {book.status === 'reading' && (
          <div className="w-full">
            <div className="flex justify-between text-[10px] font-semibold text-slate-400 mb-1.5">
              <span>Reading Progress</span>
              <span>{book.progress}%</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden relative">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] relative overflow-hidden" 
                style={{ width: `${book.progress}%` }}
              >
                {/* Subtle moving shimmer highlight */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-shimmer" />
              </div>
            </div>
          </div>
        )}
      </a>
    </div>
  );
};

export default BookCard;
