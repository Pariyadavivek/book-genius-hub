
import React, { useState, useEffect } from 'react';
import { Book, User, BookStatus } from '../types';
import { storageService } from '../services/storageService';

interface BookDetailPageProps {
  id: string;
  user: User;
  onNavigateBack: () => void;
}

const BookDetailPage: React.FC<BookDetailPageProps> = ({ id, user, onNavigateBack }) => {
  const [book, setBook] = useState<Book | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<Book>>({});

  useEffect(() => {
    const loaded = storageService.getBookById(id, user.id);
    if (loaded) {
      setBook(loaded);
      setFormData(loaded);
    }
  }, [id, user.id]);

  if (!book) return <div className="p-8 text-center text-slate-500">Loading book details...</div>;

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = { ...book, ...formData } as Book;
    storageService.upsertBook(updated);
    setBook(updated);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to remove this book?')) {
      storageService.deleteBook(book.id);
      onNavigateBack();
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <button onClick={onNavigateBack} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors font-semibold">
          <i className="fa-solid fa-arrow-left"></i>
          Back to Books
        </button>
        <div className="flex gap-2">
          {!isEditing && (
            <button 
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors text-sm font-semibold"
            >
              <i className="fa-solid fa-pen-to-square mr-2"></i>
              Edit Details
            </button>
          )}
          <button 
            onClick={handleDelete}
            className="px-4 py-2 border border-red-100 rounded-lg text-red-600 hover:bg-red-50 transition-colors text-sm font-semibold"
          >
            <i className="fa-solid fa-trash-can mr-2"></i>
            Remove
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-8 md:p-12">
          {isEditing ? (
            <form onSubmit={handleUpdate} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Title</label>
                    <input 
                      type="text" 
                      value={formData.title} 
                      onChange={e => setFormData({...formData, title: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Author</label>
                    <input 
                      type="text" 
                      value={formData.author} 
                      onChange={e => setFormData({...formData, author: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Reading Status</label>
                    <select 
                      value={formData.status} 
                      onChange={e => setFormData({...formData, status: e.target.value as BookStatus})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 outline-none"
                    >
                      <option value="want_to_read">Want to Read</option>
                      <option value="reading">Reading</option>
                      <option value="read">Read</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Rating (1-5)</label>
                    <input 
                      type="range" min="1" max="5" 
                      value={formData.rating} 
                      onChange={e => setFormData({...formData, rating: Number(e.target.value)})}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-slate-400 font-bold mt-1">
                      <span>1 Star</span>
                      <span>5 Stars</span>
                    </div>
                  </div>
                  {formData.status === 'reading' && (
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Reading Progress (%)</label>
                      <input 
                        type="number" min="0" max="100" 
                        value={formData.progress} 
                        onChange={e => setFormData({...formData, progress: Number(e.target.value)})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Your Review</label>
                    <textarea 
                      rows={4}
                      value={formData.review} 
                      onChange={e => setFormData({...formData, review: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 outline-none"
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-4 pt-6">
                <button type="submit" className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors">
                  Save Changes
                </button>
                <button type="button" onClick={() => setIsEditing(false)} className="px-8 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-colors">
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="flex flex-col md:flex-row gap-12">
              <div className="w-full md:w-1/3">
                <div className="aspect-[3/4] bg-slate-100 rounded-2xl flex items-center justify-center border border-slate-200 mb-6">
                  <i className="fa-solid fa-book text-6xl text-slate-300"></i>
                </div>
                <div className="flex items-center justify-center gap-1">
                   {[...Array(5)].map((_, i) => (
                    <i 
                      key={i} 
                      className={`fa-solid fa-star text-lg ${i < book.rating ? 'text-amber-400' : 'text-slate-200'}`}
                    ></i>
                  ))}
                </div>
                <p className="text-center text-xs font-bold text-slate-400 mt-2 uppercase">Your Rating</p>
              </div>

              <div className="flex-1 space-y-8">
                <div>
                  <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">{book.title}</h1>
                  <p className="text-xl text-slate-500 font-medium">{book.author}</p>
                </div>

                <div className="flex gap-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">Status</span>
                    <span className={`px-4 py-1.5 rounded-full text-sm font-bold border ${
                      book.status === 'reading' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                      book.status === 'read' ? 'bg-green-50 text-green-600 border-green-100' :
                      'bg-slate-50 text-slate-600 border-slate-100'
                    }`}>
                      {book.status.split('_').join(' ').toUpperCase()}
                    </span>
                  </div>
                  {book.status === 'reading' && (
                    <div className="flex-1">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">Current Progress</span>
                      <div className="flex items-center gap-4">
                        <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500" style={{width: `${book.progress}%`}}></div>
                        </div>
                        <span className="text-sm font-bold text-slate-700">{book.progress}%</span>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-3 border-b border-slate-100 pb-2">Your Review</h3>
                  <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {book.review || "You haven't written a review for this book yet. Click 'Edit' to share your thoughts!"}
                  </p>
                </div>

                <div className="pt-8 text-[10px] font-bold text-slate-300 uppercase tracking-widest">
                  Added on {new Date(book.created_at).toLocaleDateString()}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetailPage;
