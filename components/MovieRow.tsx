'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Movie } from '../types';
import { IMAGE_BASE } from '../lib/tmdb';

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[]; categoryTitle: string }) {
  return (
    <div className="my-8">
      <h2 className="text-white text-xl mb-3">{categoryTitle}</h2>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {movies.map((m) => {
          const poster = m.poster_path ? `${IMAGE_BASE}${m.poster_path}` : undefined;
          return (
            <Link key={m.id} href={`/movie/${m.id}`} className="shrink-0 w-40 h-60 relative rounded overflow-hidden">
              {poster ? (
                <Image src={poster} alt={m.title} fill style={{ objectFit: 'cover' }} priority={false} />
              ) : (
                <div className="bg-gray-700 flex items-center justify-center text-sm text-gray-200">No Image</div>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 p-2 text-white text-xs">{m.title}</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
