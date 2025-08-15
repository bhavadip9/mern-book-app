import React, { useState, useEffect } from 'react';
import { booksAPI } from '../services/api';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';

const Dashboard = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    release_date: '',
    description: '',
    author: '',
    genre: '',
    pages: ''
  });
  const [error, setError] = useState('');
  
  // Search and pagination state
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    fetchBooks();
  }, [currentPage, searchQuery, sortBy, sortOrder]);

  const fetchBooks = async (resetPage = false) => {
    try {
      setLoading(true);
      const page = resetPage ? 1 : currentPage;
      
      const params = {
        page,
        limit: 6,
        search: searchQuery,
        sortBy,
        sortOrder
      };

      const response = await booksAPI.getAll(params);
      setBooks(response.data.data);
      setPagination(response.data.pagination);
      
      if (resetPage && currentPage !== 1) {
        setCurrentPage(1);
      }
    } catch (error) {
      console.error('Failed to fetch books:', error);
      setError('Failed to load books');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (editingBook) {
        await booksAPI.update(editingBook._id, formData);
      } else {
        await booksAPI.create(formData);
      }
      
      setFormData({
        name: '',
        release_date: '',
        description: '',
        author: '',
        genre: '',
        pages: ''
      });
      setShowForm(false);
      setEditingBook(null);
      fetchBooks();
    } catch (error) {
      setError('Failed to save book');
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setFormData({
      name: book.name,
      release_date: book.release_date.split('T')[0],
      description: book.description,
      author: book.author || '',
      genre: book.genre || '',
      pages: book.pages || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await booksAPI.delete(bookId);
        fetchBooks();
      } catch (error) {
        setError('Failed to delete book');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      release_date: '',
      description: '',
      author: '',
      genre: '',
      pages: ''
    });
    setShowForm(false);
    setEditingBook(null);
    setError('');
  };

  // Search and pagination handlers
  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handleSort = (field, order) => {
    setSortBy(field);
    setSortOrder(order);
    setCurrentPage(1); // Reset to first page when sorting
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <div className="text-lg text-gray-600">Loading books...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4 sm:mb-0">
            My Book Collection
          </h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary"
          >
            {showForm ? 'Cancel' : 'Add New Book'}
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        {/* Search and Sort Bar */}
        {!showForm && (
          <SearchBar
            onSearch={handleSearch}
            onSort={handleSort}
            currentSearch={searchQuery}
            isLoading={loading}
          />
        )}

        {/* Add/Edit Book Form */}
        {showForm && (
          <div className="card mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              {editingBook ? 'Edit Book' : 'Add New Book'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Book Name */}
                <div className="lg:col-span-1">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Book Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                    placeholder="Enter book name"
                  />
                </div>

                {/* Release Date */}
                <div>
                  <label htmlFor="release_date" className="block text-sm font-medium text-gray-700 mb-2">
                    Release Date *
                  </label>
                  <input
                    id="release_date"
                    type="date"
                    name="release_date"
                    value={formData.release_date}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                  />
                </div>

                {/* Author */}
                <div>
                  <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-2">
                    Author
                  </label>
                  <input
                    id="author"
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter author name"
                  />
                </div>

                {/* Genre */}
                <div>
                  <label htmlFor="genre" className="block text-sm font-medium text-gray-700 mb-2">
                    Genre
                  </label>
                  <input
                    id="genre"
                    type="text"
                    name="genre"
                    value={formData.genre}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter genre"
                  />
                </div>

                {/* Pages */}
                <div>
                  <label htmlFor="pages" className="block text-sm font-medium text-gray-700 mb-2">
                    Pages
                  </label>
                  <input
                    id="pages"
                    type="number"
                    name="pages"
                    value={formData.pages}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Number of pages"
                    min="1"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  className="form-textarea"
                  placeholder="Enter book description"
                  rows="4"
                />
              </div>

              {/* Form Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button type="submit" className="btn-primary">
                  {editingBook ? 'Update Book' : 'Add Book'}
                </button>
                <button type="button" onClick={resetForm} className="btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Books Grid */}
        {books.length === 0 ? (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <svg
                className="mx-auto h-16 w-16 text-gray-400 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No books found</h3>
              <p className="text-gray-600">Start by adding your first book to the collection!</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book) => (
              <div key={book._id} className="card hover:shadow-lg transition-shadow duration-300">
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                    {book.name}
                  </h3>
                  
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span className="font-medium">Author:</span>
                      <span className="text-right">{book.author || 'Not specified'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Genre:</span>
                      <span className="text-right">{book.genre || 'Not specified'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Pages:</span>
                      <span className="text-right">{book.pages || 'Not specified'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Release Date:</span>
                      <span className="text-right">{new Date(book.release_date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    <span className="font-medium">Description:</span>{' '}
                    {book.description.length > 120 
                      ? `${book.description.substring(0, 120)}...` 
                      : book.description
                    }
                  </p>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => handleEdit(book)}
                    className="btn-success flex-1"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(book._id)}
                    className="btn-danger flex-1"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Pagination */}
        {pagination && (
          <div className="mt-8">
            <Pagination
              pagination={pagination}
              onPageChange={handlePageChange}
              isLoading={loading}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
