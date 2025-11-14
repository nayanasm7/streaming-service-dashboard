'use client';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-white text-2xl font-bold">Streamy</Link>
        <nav className="flex gap-4 text-sm text-gray-200">
          <Link href="#">Home</Link>
          <Link href="#">TV Shows</Link>
          <Link href="#">Movies</Link>
          <Link href="#">My List</Link>
        </nav>
      </div>
    </header>
  );
}
