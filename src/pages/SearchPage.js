import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useDynamicTitles, useFetch } from "../hooks";
import { MovieCard, renderSkeletons } from "../components";

const SearchPage = ({ apiPath }) => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");

  const url = `https://api.themoviedb.org/3/${apiPath}?api_key=${process.env.REACT_APP_API_KEY}&query=${query}`;

  const { data: movies, isLoading, error, setUrl } = useFetch(url);

  useEffect(() => {
    const url = `https://api.themoviedb.org/3/${apiPath}?api_key=${process.env.REACT_APP_API_KEY}&query=${query}`;
    setUrl(url);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  useDynamicTitles(`Your Search Results for ${query}`);
  return (
    <div className="pt-4">
      <h2 className="text-4xl dark:text-white mb-2 text-slate-800">
        Search Results For: {query}
      </h2>
      <div className="flex max-md:justify-evenly">
        <div className="flex flex-wrap max-sm:justify-evenly">
          {isLoading && renderSkeletons()}
          {error && <p className="dark:text-white">Some issue searching your data!</p>}
          {movies && movies.results.length === 0 && <p className="dark:text-white">No Movies Found for your keyword</p> }
          {movies &&
            movies.results.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
