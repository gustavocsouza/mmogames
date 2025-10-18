'use client'

export default function Search({ searchTerm, onChangeSearchTerm }) {
  return (
    <input 
      className="bg-white opacity-80 w-full my-4 rounded-full outline-0 text-black px-4 py-2"
      type="text"
      placeholder="Search for games"
      value={searchTerm}
      onChange={onChangeSearchTerm}
    />
  )
}
