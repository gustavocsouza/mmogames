import React from 'react'

export default function Card({ game }) {
  return (
    <div>
      <img
        className='rounded-2xl' 
        src={game.thumbnail}
        width={400}
        height={400}
      />
      <div>
        <h3 className='text-xl font-bold mb-4 mt-2'>
          {game.title}
        </h3>
        <div className='text-sm flex flex-col gap-2 opacity-90'>
          <p className='line-clamp-3'>{game.short_description}</p>
          <p>{game.developer}</p>
          <p className='uppercase'>
            {game.platform}
          </p>
        </div>
      </div>
    </div>
  )
}
