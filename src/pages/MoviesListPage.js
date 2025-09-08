import React from 'react'
import { MovieCard, renderSkeletons } from '../components'
import { useDynamicTitles, useFetch } from '../hooks'
import { Navigate } from 'react-router-dom'

const MoviesListPage = ( {apiPath, title} ) => {
    const url = `https://api.themoviedb.org/3/${apiPath}?api_key=${process.env.REACT_APP_API_KEY}`

    const {data: movies, isLoading, error} = useFetch(url)
    console.log(error);
    
    useDynamicTitles(title);
  return (
    <div className="flex md:justify-evenly">
        <div className="flex flex-wrap max-sm:justify-evenly">
            { isLoading && renderSkeletons()}
            { error && <Navigate to='/page_not_found' />}
            {movies && movies.results.map(movie => <MovieCard key={movie.id} movie = {movie} />)} 
        </div>
    </div>
  )
}

// yaha movie.result.map cuz url se jo fetch ho raha hai wo movies mai de raha data hamm , but wo JSON jo hai uske results key ke andaar mail details hai

export default MoviesListPage