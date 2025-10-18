'use client'

import { useState } from "react";
import { AnimatePresence, motion } from 'motion/react';

export default function Sidebar({ genres, selectedGenre, onGenreSelect }) {
  const [filtersButton, setFiltersButton] = useState(false);

  function handleSelect(genre) {
    if (selectedGenre === genre) {
      onGenreSelect(null); // desmarca se clicar no mesmo
    } else {
      onGenreSelect(genre); // seleciona o novo
    }
  }

  return (
    <div className='sm:col-span-2'>
      <button
        className="sm:hidden mb-2"
        onClick={() => setFiltersButton(prevState => !prevState)}
      >
        Filters
      </button>

          <motion.div 
            className={`${!filtersButton ? "hidden" : "mb-4"} sm:block`}
            initial={{ scaleY: 0, opacity: 0 }}      // começa "achatada"
            animate={{ scaleY: 1, opacity: 1 }}      // cresce para baixo
            exit={{ scaleY: 0, opacity: 0 }}         // encolhe ao sumir
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            style={{ transformOrigin: 'top' }}       // ponto de crescimento: topo
            layout
          >
            <strong>Gênero</strong>
            <ul className="sm:grid-cols-1 grid-cols-3 text-sm grid">
              {genres.map((genre) => (
                <li key={genre}>
                  <label>
                    <input
                      type='checkbox'
                      checked={selectedGenre === genre}
                      onChange={() => handleSelect(genre)}
                    />
                    {genre}
                  </label>
                </li>
              ))}
            </ul>
          </motion.div>
    </div>
  );
}
