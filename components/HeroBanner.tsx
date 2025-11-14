import Image from 'next/image';
import { Movie } from '../types';
import { IMAGE_BASE } from '../lib/tmdb';

export default function HeroBanner({ movie }: { movie: Movie }) {
  if (!movie) return null;
  const imageUrl = movie.backdrop_path || movie.poster_path ? `${IMAGE_BASE}${movie.backdrop_path ?? movie.poster_path}` : null;
  return (
    <section className="relative h-[60vh] w-full overflow-hidden rounded-b-2xl">
      {imageUrl && (
        <Image src={imageUrl} alt={movie.title} fill priority style={{ objectFit: 'cover' }} />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      <div className="absolute left-8 bottom-12 text-white max-w-2xl">
        <h1 className="text-4xl font-bold">{movie.title}</h1>
        <p className="mt-3 text-sm line-clamp-3">{movie.overview}</p>
      </div>
    </section>
  );
}
