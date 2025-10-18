/*SearchBar.jsx → Input field for typing movie queries.

Why? Keeps the search input separate so you can style or reuse it easily. */

import React from 'react';

export default function SearchBar({ query, setQuery, onSearch }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={onSearch}>Search</button>
    </div>
  );
}
