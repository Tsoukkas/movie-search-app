import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import axios from "axios";

interface FavouriteMovie {
  _id: string;
  movieId: number;
  title: string;
  poster_path: string;
  userId: string;
}

export default function Favourites() {
  const [favourites, setFavourites] = useState<FavouriteMovie[]>([]);
  const userId = "user123"; // Replace with actual user ID if you add auth later

  useEffect(() => {
    const fetchFavourites = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/favourites/${userId}`);
        setFavourites(res.data);
      } catch (err) {
        console.error("Error fetching favourites:", err);
      }
    };

    fetchFavourites();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Your Favourites</h1>

      {favourites.length === 0 ? (
        <p>No favourites added yet.</p>
      ) : (
        <div className="movies-grid">
          {favourites.map((movie) => (
            <MovieCard
              key={movie._id}
              movie={{
                id: movie.movieId,
                title: movie.title,
                poster_path: movie.poster_path,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
