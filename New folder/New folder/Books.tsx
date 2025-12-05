import { BookOpen, Plus, CheckCircle, Clock, Star, Upload, X } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Book {
  id: string;
  title: string;
  author: string;
  status: 'reading' | 'finished' | 'want-to-read';
  coverImage?: string;
  rating?: number;
  startDate?: string;
  finishDate?: string;
  notes?: string;
}

const initialBooks: Book[] = [
  {
    id: '1',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    status: 'reading',
    coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&q=80',
    startDate: '2024-11-15',
    notes: 'Great insights on writing maintainable code',
  },
  {
    id: '2',
    title: 'The Pragmatic Programmer',
    author: 'David Thomas & Andrew Hunt',
    status: 'finished',
    coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&q=80',
    rating: 5,
    startDate: '2024-09-01',
    finishDate: '2024-10-30',
    notes: 'Essential reading for any developer',
  },
  {
    id: '3',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    status: 'want-to-read',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80',
  },
];

export function Books() {
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'reading' | 'finished' | 'want-to-read'>('all');
  const [newBook, setNewBook] = useState<Partial<Book>>({
    title: '',
    author: '',
    status: 'reading',
    notes: '',
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setNewBook({ ...newBook, coverImage: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (newBook.title && newBook.author) {
      const book: Book = {
        id: Date.now().toString(),
        title: newBook.title,
        author: newBook.author,
        status: newBook.status || 'reading',
        coverImage: newBook.coverImage,
        notes: newBook.notes,
        startDate: newBook.status === 'reading' ? new Date().toISOString().split('T')[0] : undefined,
      };
      setBooks([book, ...books]);
      setNewBook({
        title: '',
        author: '',
        status: 'reading',
        notes: '',
      });
      setImagePreview(null);
      setShowAddForm(false);
    }
  };

  const handleStatusChange = (bookId: string, newStatus: 'reading' | 'finished' | 'want-to-read') => {
    setBooks(
      books.map((book) => {
        if (book.id === bookId) {
          const updates: Partial<Book> = { status: newStatus };
          if (newStatus === 'reading' && !book.startDate) {
            updates.startDate = new Date().toISOString().split('T')[0];
          }
          if (newStatus === 'finished') {
            updates.finishDate = new Date().toISOString().split('T')[0];
          }
          return { ...book, ...updates };
        }
        return book;
      })
    );
  };

  const handleRating = (bookId: string, rating: number) => {
    setBooks(
      books.map((book) => (book.id === bookId ? { ...book, rating } : book))
    );
  };

  const filteredBooks = selectedStatus === 'all' 
    ? books 
    : books.filter((book) => book.status === selectedStatus);

  const readingCount = books.filter((b) => b.status === 'reading').length;
  const finishedCount = books.filter((b) => b.status === 'finished').length;
  const wantToReadCount = books.filter((b) => b.status === 'want-to-read').length;

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-sm p-8 border-t-4 border-yellow-600">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-gray-900 mb-2">My Reading List</h1>
            <p className="text-gray-600">
              Track your reading journey, save your thoughts, and manage your book collection.
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
          >
            <Plus size={20} />
            Add Book
          </button>
        </div>
      </div>

      {/* Add Book Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-900">Add New Book</h2>
            <button
              onClick={() => {
                setShowAddForm(false);
                setImagePreview(null);
              }}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleAddBook} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="title" className="block text-gray-700 mb-2">
                  Book Title
                </label>
                <input
                  type="text"
                  id="title"
                  value={newBook.title}
                  onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="Enter book title"
                />
              </div>

              <div>
                <label htmlFor="author" className="block text-gray-700 mb-2">
                  Author
                </label>
                <input
                  type="text"
                  id="author"
                  value={newBook.author}
                  onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="Enter author name"
                />
              </div>

              <div>
                <label htmlFor="status" className="block text-gray-700 mb-2">
                  Status
                </label>
                <select
                  id="status"
                  value={newBook.status}
                  onChange={(e) => setNewBook({ ...newBook, status: e.target.value as any })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                >
                  <option value="reading">Currently Reading</option>
                  <option value="finished">Finished</option>
                  <option value="want-to-read">Want to Read</option>
                </select>
              </div>

              <div>
                <label htmlFor="cover" className="block text-gray-700 mb-2">
                  Book Cover
                </label>
                <div className="flex items-center gap-2">
                  <label className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <Upload size={20} />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      id="cover"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            {imagePreview && (
              <div className="flex items-center gap-4">
                <ImageWithFallback
                  src={imagePreview}
                  alt="Book cover preview"
                  className="w-24 h-32 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview(null);
                    setNewBook({ ...newBook, coverImage: undefined });
                  }}
                  className="text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </div>
            )}

            <div>
              <label htmlFor="notes" className="block text-gray-700 mb-2">
                Notes (Optional)
              </label>
              <textarea
                id="notes"
                value={newBook.notes}
                onChange={(e) => setNewBook({ ...newBook, notes: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none"
                placeholder="Your thoughts about this book..."
              />
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                Add Book
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setImagePreview(null);
                }}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-yellow-600">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <BookOpen className="text-yellow-600" size={24} />
            </div>
            <h3 className="text-gray-900">Currently Reading</h3>
          </div>
          <p className="text-gray-900 ml-11">{readingCount} {readingCount === 1 ? 'book' : 'books'}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-green-600">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <h3 className="text-gray-900">Finished</h3>
          </div>
          <p className="text-gray-900 ml-11">{finishedCount} {finishedCount === 1 ? 'book' : 'books'}</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-gray-600">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-gray-100 rounded-lg">
              <Clock className="text-gray-600" size={24} />
            </div>
            <h3 className="text-gray-900">Want to Read</h3>
          </div>
          <p className="text-gray-900 ml-11">{wantToReadCount} {wantToReadCount === 1 ? 'book' : 'books'}</p>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-gray-700">Filter by:</span>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedStatus('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedStatus === 'all'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Books
            </button>
            <button
              onClick={() => setSelectedStatus('reading')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedStatus === 'reading'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Currently Reading
            </button>
            <button
              onClick={() => setSelectedStatus('finished')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedStatus === 'finished'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Finished
            </button>
            <button
              onClick={() => setSelectedStatus('want-to-read')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedStatus === 'want-to-read'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Want to Read
            </button>
          </div>
        </div>
      </div>

      {/* Books Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
          >
            {book.coverImage && (
              <ImageWithFallback
                src={book.coverImage}
                alt={book.title}
                className="w-full h-64 object-cover"
              />
            )}
            <div className="p-6">
              <h3 className="text-gray-900 mb-1">{book.title}</h3>
              <p className="text-gray-600 mb-4">by {book.author}</p>

              <div className="mb-4">
                <select
                  value={book.status}
                  onChange={(e) => handleStatusChange(book.id, e.target.value as any)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                >
                  <option value="reading">Currently Reading</option>
                  <option value="finished">Finished</option>
                  <option value="want-to-read">Want to Read</option>
                </select>
              </div>

              {book.status === 'finished' && (
                <div className="mb-4">
                  <p className="text-gray-700 text-sm mb-2">Your Rating:</p>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleRating(book.id, star)}
                        className="focus:outline-none"
                      >
                        <Star
                          size={20}
                          className={
                            star <= (book.rating || 0)
                              ? 'fill-yellow-500 text-yellow-500'
                              : 'text-gray-300'
                          }
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {book.notes && (
                <div className="mb-4">
                  <p className="text-gray-700 text-sm mb-1">Notes:</p>
                  <p className="text-gray-600 text-sm">{book.notes}</p>
                </div>
              )}

              <div className="text-sm text-gray-500 space-y-1">
                {book.startDate && (
                  <p>Started: {new Date(book.startDate).toLocaleDateString()}</p>
                )}
                {book.finishDate && (
                  <p>Finished: {new Date(book.finishDate).toLocaleDateString()}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="bg-gray-50 rounded-lg p-12 text-center">
          <BookOpen className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-600">No books in this category yet.</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="mt-4 text-yellow-600 hover:text-yellow-700"
          >
            Add your first book
          </button>
        </div>
      )}
    </div>
  );
}
