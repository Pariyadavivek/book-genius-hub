
export type BookStatus = 'want_to_read' | 'reading' | 'read';

export interface Book {
  id: string;
  user_id: string;
  title: string;
  author: string;
  status: BookStatus;
  rating: number;
  review: string;
  is_favorite: boolean;
  progress: number; // 0-100, only for 'reading'
  created_at: string;
}

export interface User {
  id: string;
  email: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
