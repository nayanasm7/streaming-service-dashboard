import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import { getHomeLists } from '../lib/tmdb';

export default async function Page() {
  const lists = await getHomeLists();
  const hero = lists.popular[0] ?? lists.topRated[0] ?? lists.upcoming[0];

  return (
    <div className="space-y-8">
      <HeroBanner movie={hero} />
      <MovieRow movies={lists.popular} categoryTitle="Popular" />
      <MovieRow movies={lists.topRated} categoryTitle="Top Rated" />
      <MovieRow movies={lists.upcoming} categoryTitle="Upcoming" />
    </div>
  );
}
