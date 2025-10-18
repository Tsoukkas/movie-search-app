import axios from 'axios';

export interface Movie {
  id: number;
  title: string;
  poster_path: string | null; // ✅ Some movies may not have posters
}

export async function searchMovies(query: string): Promise<Movie[]> {
  try {
    const response = await axios.get(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        query
      )}&api_key=1c81a9f8763e5b6a8ca7043915d9a2cb`
    );

    // ✅ Return only what matches the Movie interface
    return response.data.results.map((movie: any) => ({
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
    }));
  } catch (error) {
    console.error('Error fetching movies:', error);
    return [];
  }
}
