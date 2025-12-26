
import React, { useState, useEffect } from 'react';
import { User, Book } from './types';
import { storageService } from './services/storageService';
import Layout from './components/Layout';
import ChatBot from './components/ChatBot';
import LoginPage from './pages/LoginPage';
import BookListPage from './pages/BookListPage';
import BookDetailPage from './pages/BookDetailPage';
import AddBookPage from './pages/AddBookPage';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(storageService.getCurrentUser());
  const [hash, setHash] = useState(window.location.hash);
  const [userBooks, setUserBooks] = useState<Book[]>([]);

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (user) {
      setUserBooks(storageService.getBooks(user.id));
    } else {
      setUserBooks([]);
      if (hash !== '' && hash !== '#/login') {
        window.location.hash = '#/login';
      }
    }
  }, [user, hash]);

  const handleLogin = (email: string) => {
    const currentUser = storageService.getCurrentUser();
    setUser(currentUser);
    window.location.hash = '#/books';
  };

  const handleLogout = () => {
    storageService.setUser(null);
    setUser(null);
    window.location.hash = '#/login';
  };

  const renderContent = () => {
    if (!user) return <LoginPage onLogin={handleLogin} />;

    const path = hash.replace('#', '');
    
    // Simple Router
    if (path === '/books' || path === '') {
      return <BookListPage user={user} />;
    }
    
    if (path === '/books/new') {
      return <AddBookPage user={user} onSuccess={() => window.location.hash = '#/books'} />;
    }

    if (path.startsWith('/books/')) {
      const id = path.split('/')[2];
      return <BookDetailPage id={id} user={user} onNavigateBack={() => window.location.hash = '#/books'} />;
    }

    return <BookListPage user={user} />;
  };

  return (
    <div className="min-h-screen">
      {!user ? (
        renderContent()
      ) : (
        <Layout user={user} onLogout={handleLogout}>
          {renderContent()}
          <ChatBot books={userBooks} />
        </Layout>
      )}
    </div>
  );
};

export default App;
