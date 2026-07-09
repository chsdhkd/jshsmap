import { Search } from 'lucide-react'
import type { Room } from '../types'

interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  suggestions: Room[];
  onSelect: (room: Room) => void;
  isSearching: boolean;
}

export function SearchBar({
  query,
  onQueryChange,
  suggestions,
  onSelect,
  isSearching,
}: SearchBarProps) {
  return (
    <div className="relative">
      <label className="mb-3 flex items-center gap-2 text-sm font-medium text-zinc-700">
        <Search size={16} className="text-amber-400" />
        교실 이름을 검색하세요
      </label>
      <div className="relative">
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="예) 물리실, 교무실, 2학년 3반"
          className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 pr-12 text-base outline-none transition focus:border-amber-400 focus:bg-white"
        />
        <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
          {isSearching ? (
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-amber-400 border-t-transparent" />
          ) : (
            <Search size={18} className="text-zinc-400" />
          )}
        </div>
      </div>
      {suggestions.length > 0 && (
        <div className="absolute z-20 mt-2 w-full rounded-2xl border border-zinc-200 bg-white p-2 shadow-lg">
          {suggestions.map((room) => (
            <button
              key={room.name}
              type="button"
              onClick={() => onSelect(room)}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition hover:bg-amber-50"
            >
              <span className="font-medium text-zinc-800">{room.name}</span>
              <span className="text-sm text-zinc-500">
                {room.building} {room.floor}층
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
