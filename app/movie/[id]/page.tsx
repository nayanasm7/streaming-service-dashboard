import Image from 'next/image';
import { fetchMovieDetails, IMAGE_BASE } from '../../../lib/tmdb';
import { Movie } from '../../../types';

export default async function MoviePage({ params }: { params: { id: string } }) {
  const id = params.id;
  const movie: Movie = await fetchMovieDetails(id);
  const poster = movie.backdrop_path ?? movie.poster_path ? `${IMAGE_BASE}${movie.backdrop_path ?? movie.poster_path}` : null;

  return (
    <div className="py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 relative h-96 w-full rounded overflow-hidden">
          {poster && <Image src={poster} alt={movie.title} fill style={{ objectFit: 'cover' }} />}
        </div>
        <div className="md:col-span-2 text-white">
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="mt-4 text-sm">{movie.overview}</p>
          <div className="mt-6 text-sm text-gray-300">
            <div>Release date: {movie.release_date}</div>
            <div>Rating: {movie.vote_average ?? 'N/A'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
