import { useEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent, WheelEvent as ReactWheelEvent } from 'react'
import { Minus, Plus, RotateCcw, Sparkles } from 'lucide-react'
import type { Room } from '../types'

interface MapViewerProps {
  building: string;
  floor: number;
  rooms: Room[];
  selectedRoom: Room | null;
  onSelectRoom: (room: Room) => void;
}

function getMapCandidates(building: string, floor: number) {
  const base = `${building}${floor}`
  return [
    `/maps/${base}.png`,
    `/maps/${base}층.png`,
    `/maps/${base}.svg`,
    `/maps/${base}층.svg`,
  ]
}

export function MapViewer({
  building,
  floor,
  rooms,
  selectedRoom,
  onSelectRoom,
}: MapViewerProps) {
  const [scale, setScale] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const [mapSrc, setMapSrc] = useState('/maps/본관3.png')
  const [mapCandidates, setMapCandidates] = useState<string[]>(() => getMapCandidates('본관', 3))
  const dragOrigin = useRef({ x: 0, y: 0, startX: 0, startY: 0 })

  useEffect(() => {
    setScale(1)
    setOffset({ x: 0, y: 0 })
    const candidates = getMapCandidates(building, floor)
    setMapCandidates(candidates)
    setMapSrc(candidates[0])
  }, [building, floor, selectedRoom])

  const mapImage = useMemo(() => mapSrc, [mapSrc])

  const handleWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    event.preventDefault()
    const delta = event.deltaY > 0 ? -0.1 : 0.1
    setScale((current) => Math.min(2.8, Math.max(0.9, Number((current + delta).toFixed(2)))))
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragOrigin.current = {
      x: offset.x,
      y: offset.y,
      startX: event.clientX,
      startY: event.clientY,
    }
    setDragging(true)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    setOffset({
      x: dragOrigin.current.x + event.clientX - dragOrigin.current.startX,
      y: dragOrigin.current.y + event.clientY - dragOrigin.current.startY,
    })
  }

  const handleMapError = () => {
    setMapSrc((current) => {
      const currentIndex = mapCandidates.indexOf(current)
      const nextIndex = currentIndex >= 0 ? currentIndex + 1 : 0
      if (nextIndex < mapCandidates.length) {
        return mapCandidates[nextIndex]
      }
      return current
    })
  }

  return (
    <div className="rounded-[28px] border border-zinc-200 bg-zinc-50 p-3 shadow-inner">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-zinc-500">현재 보기</p>
          <p className="text-xl font-semibold text-zinc-900">{building} {floor}층</p>
        </div>
        <div className="rounded-full bg-white px-3 py-1 text-sm text-zinc-600 shadow-sm">
          <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-amber-400" />
          지도 탐색 중
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[24px] border border-zinc-200 bg-white">
        <div
          className="relative h-[360px] overflow-hidden sm:h-[480px]"
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
        >
          <img
            src={mapImage}
            alt={`${building} ${floor}층 배치도`}
            className="h-full w-full object-contain"
            onError={handleMapError}
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
              transformOrigin: 'center center',
              transition: dragging ? 'none' : 'transform 180ms ease-out',
              cursor: dragging ? 'grabbing' : 'grab',
            }}
          />

          {selectedRoom && (
            <div
              className="pointer-events-none absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-amber-300 bg-amber-400/80 shadow-[0_0_0_8px_rgba(255,212,0,0.2)]"
              style={{
                left: `${(selectedRoom.x / 800) * 100}%`,
                top: `${(selectedRoom.y / 500) * 100}%`,
                animation: 'pulse 1.4s infinite',
              }}
            />
          )}
        </div>

        <div className="absolute bottom-3 right-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setScale((value) => Math.min(2.8, Number((value + 0.1).toFixed(2))))}
            className="rounded-full bg-white p-3 shadow-lg transition hover:bg-zinc-100"
          >
            <Plus size={18} />
          </button>
          <button
            type="button"
            onClick={() => setScale((value) => Math.max(0.9, Number((value - 0.1).toFixed(2))))}
            className="rounded-full bg-white p-3 shadow-lg transition hover:bg-zinc-100"
          >
            <Minus size={18} />
          </button>
          <button
            type="button"
            onClick={() => {
              setScale(1)
              setOffset({ x: 0, y: 0 })
            }}
            className="rounded-full bg-white p-3 shadow-lg transition hover:bg-zinc-100"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm">
        <div className="flex items-center gap-2 text-sm text-zinc-600">
          <Sparkles size={16} className="text-amber-400" />
          원하는 공간을 선택하면 지도에서 위치가 강조됩니다.
        </div>
        <div className="text-sm font-semibold text-zinc-700">배율 {scale.toFixed(1)}x</div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {rooms.map((room) => (
          <button
            key={room.name}
            type="button"
            onClick={() => onSelectRoom(room)}
            className={`rounded-2xl border px-3 py-2 text-left text-sm transition ${
              selectedRoom?.name === room.name
                ? 'border-amber-300 bg-amber-50 text-zinc-900'
                : 'border-zinc-200 bg-white text-zinc-700 hover:border-amber-200 hover:bg-amber-50'
            }`}
          >
            {room.name}
          </button>
        ))}
      </div>
    </div>
  )
}
