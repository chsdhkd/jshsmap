import { Compass, MapPinned } from 'lucide-react'
import type { Room } from '../types'

interface RoomCardProps {
  room: Room;
  onOpen: (room: Room) => void;
}

export function RoomCard({ room, onOpen }: RoomCardProps) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-zinc-700">
        <MapPinned size={16} className="text-amber-400" />
        {room.name}
      </div>
      <div className="space-y-1 text-sm text-zinc-600">
        <p>건물: {room.building}</p>
        <p>층: {room.floor}층</p>
        <p>위치: {room.building} {room.floor}층</p>
      </div>
      <button
        type="button"
        onClick={() => onOpen(room)}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-700"
      >
        <Compass size={16} />
        배치도 보기
      </button>
    </div>
  )
}
