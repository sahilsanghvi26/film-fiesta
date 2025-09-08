import { useEffect } from 'react'

const useDynamicTitles = (title) => {
  return (
    useEffect(() => {
        document.title = title;

        return() => {
            document.title = 'FilmFiesta'
        }
    }, [title])
  )
}

export default useDynamicTitles