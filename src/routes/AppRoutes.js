import React from "react";
import { Route, Routes } from "react-router-dom";
import { MovieDetailPage, MoviesListPage, PageNotFound, SearchPage } from "../pages";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MoviesListPage key='nowPlaying' apiPath='movie/now_playing' title='Now Playing | FilmFiesta' />} /> 
      <Route path="/movies/popular" element={<MoviesListPage key='popular' apiPath='movie/popular' title='Popular | FilmFiesta' />} />
      <Route path="/movies/top-rated" element={<MoviesListPage key='topRated' apiPath='movie/top_rated' title='Top Rated | FilmFiesta' />} />
      <Route path="/movies/upcoming" element={<MoviesListPage key='upcoming' apiPath='movie/upcoming' title='Upcoming | FilmFiesta' />} />
      <Route path="/movies/:id" element={<MovieDetailPage apiPath='movie'/>} />
      <Route path="*" element={<PageNotFound />} />
      <Route path="/movies/search" element={<SearchPage apiPath='search/movie' />}/>
    </Routes>
  );
};

export default AppRoutes;

// yaha sabko alag key diya hai so react ko lage ki ye sabb different components hai so re-render ho jabb route change kare warna MovieListPage same hi hai but diffrent path se sabb load kar raha hai sirf 
