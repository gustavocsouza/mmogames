'use client'

import { getGames } from '@/app/services/api';
import ListCards from './components/ListCards';
import Search from './components/Search';
import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';

export default function Home() {
  const [games, setGames] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState(null);

  const filteredGames = games.filter(game => {
    const matchesSearch = game.title?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre ? game.genre === selectedGenre : true;
    return matchesSearch && matchesGenre;
  });

  // Pega os valores de generos e remove os duplicados
  const genres = [...new Set(games.map(game => game.genre))];

  function handleSearch(e) {
    setSearchTerm(e.target.value);
  }
  
  useEffect(() => {
    async function load() {
      setIsLoading(true);
      const data = await getGames();
      setGames(data)
      setIsLoading(false);
    }

    load();
  }, []);

  
  return (
    <div className="bg-[url('/assets/img/bg.jpg')] bg-fixed bg-cover min-h-screen">
      
      <main className="z-10 sm:mx-auto mx-4 sm:w-[1440px]">
        <Search 
          searchTerm={searchTerm}
          onChangeSearchTerm={handleSearch}
        />
        <div className='sm:grid grid-cols-10'>
          <Sidebar 
            genres={genres}
            onGenreSelect={setSelectedGenre}
            selectedGenre={selectedGenre}
          />
          <ListCards 
            games={filteredGames}
            isLoading={isLoading}
          />
        </div>
      </main>
    </div>
  );
}
