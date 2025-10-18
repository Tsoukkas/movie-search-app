
/* import { useParams } from 'react-router-dom'; — What It Does
1c81a9f8763e5b6a8ca7043915d9a2cb&language=en-US
useParams is a React Hook provided by the React Router library.
It allows your component to access the dynamic parts of the URL (called route parameters).

For example, in your app’s routing setup (App.jsx), you have this route:

<Route path="/movie/:id" element={<MovieDetails />} />


Here, :id is a route parameter — a placeholder for the actual movie ID (like /movie/123).

When a user navigates to a page like:

http://localhost:5173/movie/123


React Router automatically passes the value 123 into the component through the URL.

Inside MovieDetails.jsx, you can access it using:

const { id } = useParams();


This means:

useParams() returns an object containing all route parameters.

Destructuring { id } gives you just the movie’s ID value.

So now id equals 123, and you can use it to fetch movie data from the API, display it, or perform any other logic specific to that movie.

✅ In short:
useParams lets your component “read” the values in the URL so it knows which resource (like which movie) it should display. */
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";


interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  runtime: number;
  genres: { id: number; name: string }[];
}

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=1c81a9f8763e5b6a8ca7043915d9a2cb&language=en-US`
    )
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  const addToFavourites = async () => {
    if (!movie) return;

    const favourite = {
      movieId: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      userId: "user123", // Replace with actual logged-in user
    };

    const res = await fetch("http://localhost:5000/api/favourites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(favourite),
    });

    const data = await res.json();
    if (res.ok) {
      alert("Added to favourites!");
    } else {
      alert(data.message || "Something went wrong.");
    }
  };

  if (!movie)
    return (
      <div className="flex justify-center items-center h-screen text-gray-400">
        Loading movie details...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
      <Link
        to="/"
        className="flex items-center text-gray-400 hover:text-white mb-8 transition"
      >
        <ArrowLeft className="w-5 h-5 mr-2" /> Back
      </Link>

      <div className="flex flex-col items-center bg-gray-800 p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
        <img
          src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
          alt={movie.title}
          className="w-48 h-auto rounded-lg shadow-md mb-6"
        />

        <h1 className="text-2xl font-bold mb-2">{movie.title}</h1>
        <p className="text-gray-400 text-sm mb-4">
          Release Date: <span className="text-white">{movie.release_date}</span>
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {movie.genres?.map((genre) => (
            <span
              key={genre.id}
              className="bg-gray-700 text-sm px-3 py-1 rounded-full"
            >
              {genre.name}
            </span>
          ))}
        </div>

        <p className="text-gray-300 text-sm leading-relaxed mb-6">
          {movie.overview}
        </p>

        <div className="flex justify-center gap-6 text-gray-400 text-sm mb-4">
          <p>⭐ {movie.vote_average.toFixed(1)} / 10</p>
          <p>⏱ {movie.runtime} mins</p>
        </div>

        <button
          onClick={addToFavourites}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          ❤️ Add to Favourites
        </button>
      </div>
    </div>
  );
}



/*The MovieDetails component handles the display of detailed information for a specific
 movie selected by the user. It uses the useParams hook from React Router to extract the dynamic id parameter
  from the URL (for example, /movie/123 gives id = 123). This allows the component to identify which movie’s data should
   be fetched or shown. In its current version, the component renders a simple page layout centered on the screen with 
  the movie’s ID displayed, serving as a placeholder for future details such as synopsis, rating, or release date.
   The inline styling (textAlign and marginTop) provides quick formatting,
 and the export default statement ensures it can be imported easily into the main app routing structure. */