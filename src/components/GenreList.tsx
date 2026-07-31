import React from 'react'
import useData from '@/hooks/useData';
import { Genre } from '@/hooks/useData';

function GenreList() {
    const { data: genres, error, isLoading } = useData<Genre>('/genres');

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

  return (
    <ul>
        {genres.map(genre => <li key={genre.id}>{genre.name}</li>)}
    </ul>
  )
}

export default GenreList