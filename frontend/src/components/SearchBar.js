import React, { useState, useEffect } from 'react';

const SearchBar = ({ onSearch, onSort, currentSearch = '', isLoading = false }) => {
  const [search, setSearch] = useState(currentSearch);
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    setSearch(currentSearch);
  }, [currentSearch]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch(search.trim());
  };

  const handleSortChange = (field, order) => {
    setSortBy(field);
    setSortOrder(order);
    onSort(field, order);
  };

  const clearSearch = () => {
    setSearch('');
    onSearch('');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-6">
      {/* Search Section */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-end">
        {/* Search Input */}
        <div className="flex-1">
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
            Search Books
          </label>
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <input
                id="search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, author, genre, or description..."
                className="form-input pr-10"
                disabled={isLoading}
              />
              {search && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  disabled={isLoading}
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary flex items-center gap-2 px-4 py-2 min-w-[100px]"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              )}
              Search
            </button>
          </form>
        </div>

        {/* Sort Options */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value, sortOrder)}
              className="form-input min-w-[140px]"
              disabled={isLoading}
            >
              <option value="createdAt">Date Added</option>
              <option value="name">Name</option>
              <option value="author">Author</option>
              <option value="release_date">Release Date</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Order
            </label>
            <select
              value={sortOrder}
              onChange={(e) => handleSortChange(sortBy, e.target.value)}
              className="form-input min-w-[120px]"
              disabled={isLoading}
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Search Indicator */}
      {currentSearch && (
        <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span>Searching for: <span className="font-medium">"{currentSearch}"</span></span>
          <button
            onClick={clearSearch}
            className="text-blue-600 hover:text-blue-800 font-medium ml-2"
            disabled={isLoading}
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
