import { ArrowRight } from 'lucide-react'
import type { Room } from '../types'

interface RoomListProps {
  rooms: Room[];
  selectedRoom: Room | null;
  onSelect: (room: Room) => void;
}

export function RoomList({ rooms, selectedRoom, onSelect }: RoomListProps) {
  return (
    <div className="mt-4 grid gap-2 sm:grid-cols-2">
      {rooms.map((room) => {
        const active = room.name === selectedRoom?.name
        return (
          <button
            key={room.name}
            type="button"
            onClick={() => onSelect(room)}
            className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
              active
                ? 'border-amber-300 bg-amber-50 text-zinc-900'
                : 'border-zinc-200 bg-white text-zinc-700 hover:border-amber-200 hover:bg-amber-50'
            }`}
          >
            <span className="font-medium">{room.name}</span>
            <ArrowRight size={16} className="text-zinc-400" />
          </button>
        )
      })}
    </div>
  )
}
