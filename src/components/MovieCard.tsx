/*import React from 'react';

interface Movie {
  id: number;
  title: string;
  poster_path: string;
}

export interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="movie-card">
      <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} alt={movie.title} />
      <h3>{movie.title}</h3>
    </div>
  );
}
*/
import React from 'react';
import { Link } from 'react-router-dom';

interface Movie {
  id: number;
  title: string;
  poster_path: string;
}

export interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="movie-card">
        <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} alt={movie.title} />
        <h3>{movie.title}</h3>
      </div>
    </Link>
  );
}



/*MovieCard.jsx Explanation

The MovieCard component is a reusable presentation component responsible for displaying an individual movie’s basic information. 
It receives a movie object as a prop, which includes details such as the title and poster image. Inside the component, React JSX is used to render a small card layout —
 an image of the movie (fetched dynamically from the TMDb API using the poster_path) and the movie title displayed below it. 
 The movie-card class provides a hook for styling each card uniformly across the app. By using export default,
 this component can easily be imported and reused in other parts of the application, such as in a movie list or search results grid. */