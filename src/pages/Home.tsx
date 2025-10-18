import { useState } from 'react';
import MovieCard from '../components/MovieCard';
import { searchMovies } from '../services/api';

export default function Home() {
  const [query, setQuery] = useState<string>('');
  const [movies, setMovies] = useState<any[]>([]);

  const handleSearch = async () => {
    if (!query) return;
    const results = await searchMovies(query);
    setMovies(results);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

/*Home.jsx → Search input + list of movies. */
/*Home.jsx Explanation

The Home component serves as the main page of your Movie Search App — it handles user input, triggers the movie search, and displays the search results.

State Management:
It uses the useState hook from React to manage two pieces of state:

query → the current search text typed by the user.

movies → the list of movie results returned from the API.

API Interaction:
When the user clicks the Search button, the handleSearch function runs.

It first checks if the search box isn’t empty.

Then it calls searchMovies(query), which comes from your api.js service file and fetches data from The Movie Database (TMDb) API.

The results from the API call are stored in the movies state using setMovies(results).

Rendering the UI:
The component renders:

An input box for typing movie names.

A Search button that triggers handleSearch.

A results section (div.movies-grid) that loops through the movies array using .map() and renders a MovieCard for each movie found. Each card receives a unique key (movie.id) and the full movie object as props.

Composition and Reusability:
The Home component doesn’t worry about how a movie looks — that’s handled by MovieCard.
This separation of logic (search and display) makes the app easier to maintain and extend later (for example, adding pagination or filters). */