'use client'
import { useState } from "react";
import Card from "./Card";

export default function ListCards({ games, isLoading }) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 40;

  const totalPages = Math.ceil(games.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentGames = games.slice(startIndex, endIndex);
  return (
    <div 
      className="col-span-8"
    >
      {isLoading && <p>Carregando</p>}

      {games.length <= 0 && !isLoading &&
        <p>No games was found</p>
      }

      {games.length > 0 &&
        <>
          <div className=" min-h-[350vh]">
            <div className="grid grid-cols-1 sm:grid-cols-4 sm:gap-4 gap-y-8">
              {currentGames?.map((game, index) => (
                <Card         
                  key={index}
                  game={game}
                />
              ))}
              
            </div>
          </div>
          <div className="my-12 flex justify-between text-xl">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="cursor-pointer font-bold disabled:text-gray-500 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            <span style={{ margin: "0 10px" }}>
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="cursor-pointer font-bold disabled:text-gray-500 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </>
      }
    </div>
  )
}
